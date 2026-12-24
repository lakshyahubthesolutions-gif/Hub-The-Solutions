"use client";

import { useEffect, useLayoutEffect } from "react";

/* Which sections React has finished attaching to ("hydrated"), by their
   position in page.js. Until that moment a section has to stay exactly as the
   server sent it: React compares the two, and in development it reports any
   difference, even a style added by the code below, as a hydration error. */
const attached = new Set();
const attachListeners = new Set();

/* page.js puts one of these next to every section, inside the same
   <Suspense>. It draws nothing. Its effect runs when React has attached to
   that section, which is the signal useSectionHeights waits for. */
export function SectionReady({ index }) {
  useEffect(() => {
    attached.add(index);
    attachListeners.forEach((listener) => listener(index));
    return () => {
      attached.delete(index);
    };
  }, [index]);
  return null;
}

/* The sections below the hero are skipped by the browser while they are off
   screen (the sheet in SitePage.js). A skipped section cannot work out its
   own height, so it uses the one stored on it (contain-intrinsic-block-size).
   A wrong stored height makes the page length, and so every "jump to section"
   link, wrong.

   This hook keeps the stored heights right:
   1. While a section is on screen the browser reports its real height, and
      that is stored (the ResizeObserver below).
   2. Sections that have not been on screen yet are measured once, right after
      the page has loaded: in the browser's idle moments, and at the latest
      every IDLE_WAIT ms, so a busy phone is not left waiting for long.
      Measuring lays a section out, it does not paint it.
   3. When the window width changes the heights change with it, so the
      off-screen sections are measured again.
   4. A section is only touched once React has attached to it (SectionReady
      above). The server sends the sections one by one (see page.js) and React
      attaches to them one by one, so they join in at different moments. */
/* 5. The heights are also remembered for the rest of the visit, per page and
      window size. When the visitor comes back to a page (the Back button),
      its sections get their real heights straight away instead of the first
      guess. Without that the page is the wrong length at the moment the
      browser puts the scroll position back, and the visitor lands somewhere
      else than where they left - far off on a page with tall scroll scenes. */
const remembered = new Map(); // page + window size -> [height of section 0, 1, 2, ...]
const pageKey = (path = window.location.pathname) =>
  `${path}|${window.innerWidth}|${document.documentElement.clientHeight}`;

const IDLE_WAIT = 300; // longest wait for an idle moment before measuring anyway (ms)
const IDLE_SPARE = 8; // keep going in the same idle moment while this much of it is left (ms)

function useSectionHeights() {
  // 5. Coming back to a page: hand out the remembered heights before the
  // browser draws or restores the scroll position (a layout effect runs
  // that early). On a fresh page load nothing is remembered yet, so the
  // sections the server sent are left alone.
  useLayoutEffect(() => {
    const sheet = document.querySelector("[data-sheet]");
    const heights = remembered.get(pageKey());
    if (!sheet || !heights) return;
    [...sheet.children].forEach((section, index) => {
      if (heights[index] > 0 && section.tagName !== "TEMPLATE") {
        section.style.containIntrinsicBlockSize = `${heights[index]}px`;
      }
    });
  }, []);

  useEffect(() => {
    const sheet = document.querySelector("[data-sheet]");
    if (!sheet || typeof ResizeObserver === "undefined") return;

    const stored = new WeakMap();
    const watched = new Set(); // the sections React has attached to: only these are touched
    const position = new Map(); // section -> its place in page.js
    const path = window.location.pathname; // the page these sections belong to

    const store = (section, height) => {
      if (!(height > 0) || Math.abs((stored.get(section) ?? -1) - height) < 0.05) return;
      stored.set(section, height);
      section.style.containIntrinsicBlockSize = `${height}px`;
      // 5. remember it for a later return to this page
      const key = pageKey(path);
      const heights = remembered.get(key) ?? [];
      heights[position.get(section)] = height;
      remembered.set(key, heights);
    };

    // 1. on-screen sections report their own height
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        store(entry.target, entry.contentBoxSize?.[0]?.blockSize ?? entry.contentRect.height);
      }
    });

    // 2. off-screen sections are measured by hand
    const measure = (section) => {
      if (!section.isConnected) return;
      const box = section.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) return; // on screen: the observer has it

      // Un-skip the section, read its height and hand it straight back. This
      // all happens before the browser draws the next frame, so the section
      // is laid out but never painted.
      section.style.contentVisibility = "visible";
      const style = getComputedStyle(section);
      let height = parseFloat(style.height);
      if (style.boxSizing === "border-box") {
        height -=
          parseFloat(style.paddingTop) +
          parseFloat(style.paddingBottom) +
          parseFloat(style.borderTopWidth) +
          parseFloat(style.borderBottomWidth);
      }
      section.style.contentVisibility = "";
      store(section, height);
    };

    let queue = []; // sections waiting to be measured
    let idleHandle = 0; // 0 = no step is scheduled
    let started = false; // true once the page and its fonts have loaded
    let stopped = false;
    let resizeTimer = 0;
    let width = window.innerWidth;

    function schedule() {
      if (idleHandle || !queue.length) return;
      idleHandle = window.requestIdleCallback
        ? window.requestIdleCallback(step, { timeout: IDLE_WAIT })
        : window.setTimeout(step, 80);
    }
    function step(deadline) {
      idleHandle = 0;
      // At least one section per turn, more only while idle time is left,
      // so no single step gets long.
      do {
        const section = queue.shift();
        if (!section) return;
        measure(section);
      } while (deadline?.timeRemaining && !deadline.didTimeout && deadline.timeRemaining() > IDLE_SPARE);
      schedule();
    }
    const measureAll = () => {
      queue = [...watched];
      schedule();
    };

    // 4. a section joins in once React has attached to it
    const watch = (index) => {
      const section = sheet.children[index];
      // (a <template> is the stand-in for a section that is still on its way)
      if (!section || section.tagName === "TEMPLATE" || watched.has(section)) return;
      watched.add(section);
      position.set(section, index);
      observer.observe(section);
      if (!started) return; // the first full pass below will take it
      queue.push(section);
      schedule();
    };
    attached.forEach(watch);
    attachListeners.add(watch);

    const start = () => {
      const fonts = document.fonts?.ready ?? Promise.resolve();
      fonts.then(() => {
        if (stopped) return;
        started = true;
        measureAll();
      });
    };

    // 3. a new width means new heights
    const onResize = () => {
      if (window.innerWidth === width) return; // height-only changes (mobile toolbars) do not matter
      width = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measureAll, 400);
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    window.addEventListener("resize", onResize);

    return () => {
      stopped = true;
      queue = [];
      if (idleHandle) {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idleHandle);
        else window.clearTimeout(idleHandle);
      }
      observer.disconnect();
      attachListeners.delete(watch);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("load", start);
      window.removeEventListener("resize", onResize);
      for (const section of watched) {
        section.style.contentVisibility = "";
        section.style.containIntrinsicBlockSize = "";
      }
    };
  }, []);
}

/* In-page links (href="#work", "#top") are scrolled by the smooth scroller
   (SmoothScroll.js). Left alone, the browser would also add "/#work" to the
   history, and Next.js cannot go back to a history entry it did not create:
   after visiting another page, Back would change the address to "/#work" but
   keep showing that other page. So the browser's own jump is cancelled here,
   which means no history entry is made, and the scroller does the rest. */
function useInPageLinks() {
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      if (link?.getAttribute("href").startsWith("#")) event.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

// Wraps every page (see SitePage.js): sets the text style and runs the two
// hooks above.
export default function HomeShell({ children }) {
  useSectionHeights();
  useInPageLinks();

  // overflow-x-clip (not hidden) so position: sticky keeps working inside
  return <div className="overflow-x-clip font-body text-ink antialiased">{children}</div>;
}
