"use client";

// Shared motion pieces for the whole site.
// Everything is built on framer-motion and respects prefers-reduced-motion.

import { Fragment, useEffect, useRef, useState } from "react";
import {
  LazyMotion,
  MotionConfig,
  animate,
  domAnimation,
  m,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useMotionOff } from "./useMediaQuery";

export const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------ MotionRoot */

// The whole site sits inside this (layout.js).
//   LazyMotion   loads only the part of framer-motion the site uses: plain
//                animations, no dragging and no layout animations. That is
//                why every component is written <m.div>, not <motion.div>;
//                "strict" reports a <motion.div> that slipped in.
//   MotionConfig tones animations down for visitors who turned them off in
//                their system.
export function MotionRoot({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/* ------------------------------------------------------- useScrollRange */

// Use this instead of useTransform for anything tied to scroll progress.
//
// framer-motion can hand scroll-linked values (opacity especially) to the
// browser's native scroll timeline. That timeline does NOT hold the first/last
// value outside the range you give it — a "fade out between 10% and 40%" would
// slowly fade back in after 40%. Spelling out the whole 0..1 range fixes it:
//   [0.1, 0.4] -> [1, 0]   becomes   [0, 0.1, 0.4, 1] -> [1, 1, 0, 0]
export function useScrollRange(progress, input, output, options) {
  const fullInput = [...input];
  const fullOutput = [...output];

  if (fullInput[0] > 0) {
    fullInput.unshift(0);
    fullOutput.unshift(fullOutput[0]);
  }
  if (fullInput[fullInput.length - 1] < 1) {
    fullInput.push(1);
    fullOutput.push(fullOutput[fullOutput.length - 1]);
  }

  return useTransform(progress, fullInput, fullOutput, options);
}

/* ----------------------------------------------------- usePauseOffscreen */

// Marks an element data-paused="true" while it is off screen. globals.css
// stops the endless CSS animations inside such an element, so decorations
// only run where they can be seen. It writes straight to the DOM: no React
// re-render is involved.
export function usePauseOffscreen(ref, margin = "150px 0px") {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        node.dataset.paused = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin: margin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, margin]);
}

/* ------------------------------------------------------ useVideoOnDemand */

// For a background video that is decoration: it is not part of the first
// load. The file is fetched and played once the visitor first does something:
//   - a mouse that moves: straight away
//   - anything that scrolls the page (wheel, touch, keys): once that has
//     paused for `pause` ms, so starting the video never has to compete with
//     a scroll that is in progress
// and it only plays while `active` is true (pass "is it on screen").
// Returns true once the video is really playing, so it can be faded in.
// The <video> needs preload="none".
export function useVideoOnDemand(videoRef, active, pause = 250) {
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"];
    let timer = 0;
    const stop = () => {
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, wake));
    };
    const start = () => {
      stop();
      setWanted(true);
    };
    function wake(event) {
      if (event.type === "pointermove" && event.pointerType === "mouse") {
        start();
        return;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(start, pause);
    }
    events.forEach((name) => window.addEventListener(name, wake, { passive: true }));
    return stop;
  }, [pause]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const onPlaying = () => setPlaying(true);
    video.addEventListener("playing", onPlaying);
    return () => video.removeEventListener("playing", onPlaying);
  }, [videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active && wanted) video.play().catch(() => {});
    else video.pause();
  }, [videoRef, active, wanted]);

  return playing;
}

/* ---------------------------------------------------------------- Reveal */

// Fade + rise when the element scrolls into view.
export function Reveal({ children, className = "", delay = 0, y = 36 }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 44 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

// Parent that staggers its <RevealItem> children.
export function RevealGroup({ children, className = "", stagger = 0.09 }) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className = "" }) {
  return (
    <m.div className={className} variants={itemVariants}>
      {children}
    </m.div>
  );
}

/* ------------------------------------------------------------ SplitWords */

const SPLIT_TAGS = {
  h1: m.h1,
  h2: m.h2,
  h3: m.h3,
  p: m.p,
};

const wordVariants = {
  hidden: { y: "115%", rotate: 5 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.95, ease: EASE } },
};

// Heading whose words slide up out of a mask, one after another.
// parts: "plain string" or [["We build", ""], ["great software", "text-orchid"]]
export function SplitWords({
  as = "h2",
  parts,
  className = "",
  delay = 0,
  stagger = 0.055,
  css = false, // animate with CSS from the very first paint (hero headline)
  show, // optional boolean: when given, the caller decides when the words appear
}) {
  const Tag = SPLIT_TAGS[as] ?? m.h2;
  const list = typeof parts === "string" ? [[parts, ""]] : parts;
  const label = list.map(([text]) => text).join(" ");
  const words = list.flatMap(([text, cls = ""], p) =>
    text
      .split(" ")
      .filter(Boolean)
      .map((word, w) => ({ word, cls, key: `${p}-${w}` }))
  );

  // CSS version: same look, but it does not wait for JavaScript, so the
  // headline is on screen as early as the browser can paint it.
  if (css) {
    const Plain = as;
    return (
      <Plain className={className} aria-label={label}>
        {words.map(({ word, cls, key }, i) => (
          <Fragment key={key}>
            <span
              aria-hidden
              className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom"
            >
              <span
                className={`animate-word-in inline-block origin-bottom-left ${cls}`}
                style={{ "--in-delay": `${(delay + i * stagger).toFixed(2)}s` }}
              >
                {word}
              </span>
            </span>{" "}
          </Fragment>
        ))}
      </Plain>
    );
  }
  const trigger =
    typeof show === "boolean"
      ? { animate: show ? "show" : "hidden" }
      : { whileInView: "show", viewport: { once: true, amount: 0.5 } };

  return (
    <Tag
      className={className}
      aria-label={label}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map(({ word, cls, key }) => (
        <Fragment key={key}>
          <span
            aria-hidden
            className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom"
          >
            <m.span
              className={`inline-block origin-bottom-left ${cls}`}
              variants={wordVariants}
            >
              {word}
            </m.span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------- ScrollFillText */

function FillWord({ children, progress, range, accent }) {
  const opacity = useScrollRange(progress, range, [0.16, 1]);
  return (
    <m.span style={{ opacity }} className={accent ? "text-orchid" : undefined}>
      {children}{" "}
    </m.span>
  );
}

// Paragraph whose words "ink in" as you scroll through it.
// Wrap a word in *asterisks* to give it the accent colour.
export function ScrollFillText({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });
  const words = text.split(" ").filter(Boolean);

  return (
    <p ref={ref} className={className}>
      {words.map((raw, i) => {
        const accent = raw.startsWith("*");
        const word = raw.replaceAll("*", "");
        return (
          <FillWord
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            accent={accent}
          >
            {word}
          </FillWord>
        );
      })}
    </p>
  );
}

/* -------------------------------------------------------------- Magnetic */

// Pulls its child towards the cursor while hovered.
export function Magnetic({ children, className = "", strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </m.div>
  );
}

/* --------------------------------------------------------------- CountUp */

// Counts from 0 to `to` the first time it is seen.
export function CountUp({ to, decimals = 0, suffix = "", className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useMotionOff();

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;

    const format = (v) =>
      v.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) +
      suffix;

    if (reduce) {
      node.textContent = format(to);
      return;
    }

    const controls = animate(0, to, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = format(v);
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals, suffix, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------- ScrollFly */

// Scroll-driven entrance AND exit, tied to the scroll position:
//
//   rising into view      flies in from `from` and fades in
//   middle of the screen  rests in its normal place
//   leaving at the top    moves on towards `to`
//
// Scrolling back up plays it all in reverse.
//
// from / to = { x, y, rotate }. x and y are in vw (percent of the screen width,
// so the distance shrinks on phones), rotate is in degrees.
const FLY_REST = [0.36, 0.62]; // the part of the journey where the element sits still

function Flying({ children, className, from, to }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // a soft spring, so the element glides instead of following the wheel rigidly
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });

  const steps = [0, FLY_REST[0], FLY_REST[1], 1];
  const x = useTransform(progress, steps, [`${from.x ?? 0}vw`, "0vw", "0vw", `${to.x ?? 0}vw`]);
  const y = useTransform(progress, steps, [`${from.y ?? 0}vw`, "0vw", "0vw", `${to.y ?? 0}vw`]);
  const rotate = useTransform(progress, steps, [from.rotate ?? 0, 0, 0, to.rotate ?? 0]);
  const opacity = useTransform(progress, [0, 0.05, 0.28, 0.82, 1], [0, 0, 1, 1, 0.2]);

  // The outer element keeps its place in the layout (it is what gets measured);
  // only the inner one moves.
  return (
    <div ref={ref} className={className}>
      <m.div style={{ x, y, rotate, opacity }} className="h-full will-change-transform">
        {children}
      </m.div>
    </div>
  );
}

export function ScrollFly({ children, className = "", from = {}, to = {} }) {
  // Animations turned off: the same two boxes, standing still.
  return useMotionOff() ? (
    <div className={className}>
      <div className="h-full">{children}</div>
    </div>
  ) : (
    <Flying className={className} from={from} to={to}>
      {children}
    </Flying>
  );
}

/* ------------------------------------------------------- VelocityMarquee */

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

// Infinite ticker. It drifts on its own, speeds up while the page is being
// scrolled and flips direction with the scroll direction.
// baseVelocity is in "% of one copy per second"; negative = right to left.
export function VelocityMarquee({ children, baseVelocity = -4, className = "", pauseOnHover = false }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const reduce = useMotionOff();
  const direction = useRef(1);
  const paused = useRef(false);
  // Off screen the ticker stands still, so it costs nothing per frame.
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { margin: "150px 0px" });

  // Four identical copies sit side by side, so shifting by exactly one copy
  // (25% of the track) is invisible — that is the loop point.
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current || !inView) return;

    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;

    // Clamp delta so a background tab does not cause a jump on return.
    const step = (baseVelocity / 4) * (Math.min(delta, 64) / 1000);
    baseX.set(baseX.get() + direction.current * step * (1 + Math.abs(factor)));
  });

  return (
    <div
      ref={rootRef}
      className={`flex overflow-hidden whitespace-nowrap ${className}`}
      onMouseEnter={pauseOnHover ? () => (paused.current = true) : undefined}
      onMouseLeave={pauseOnHover ? () => (paused.current = false) : undefined}
    >
      <m.div className="flex w-max flex-nowrap will-change-transform" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex shrink-0 flex-nowrap items-center" aria-hidden={copy > 0}>
            {children}
          </div>
        ))}
      </m.div>
    </div>
  );
}
