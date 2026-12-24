"use client";

/* The full-screen menu of the navbar (opened with the two-line button).

   Desktop: the screen is split in two parts that close like doors.
     right part  the page links, big. The one the mouse is on is highlighted.
     left part   a plum "stage", as tall as the screen and a little wider
                 than the links, that shows what the highlighted link leads to:
                   Services     -> every service, in its two groups
                   other links  -> the page name, big, with one line about it
                 The stage keeps showing the last link the mouse was on, so
                 the mouse can travel from "Services" over to the list.

   Phones and tablets: there is no room (and no hover) for the stage, so the
   links fill the screen and "Services" opens its list underneath. */

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import Link from "../ui/IntentLink";
import PillButton from "../ui/PillButton";
import { EASE } from "../ui/Motion";
import { useIsDesktop } from "../ui/useMediaQuery";
import { navLinks } from "./navLinks";
import { HOME_ROUTES, site } from "../site";

/* ------------------------------------------------------------- Settings */

// One line about each page, shown on the stage while its link is highlighted.
const BLURBS = {
  Home: "Back to where it all starts.",
  About: "Our story, our numbers and what we promise.",
  Portfolio: "A selection of the projects we are proud of.",
  Contact: "Tell us about your idea. We reply within 24 hours.",
};

const SERVICES = navLinks.find((item) => item.dropdown)?.text ?? "Services";
// The service groups, with the services numbered 1, 2, 3 ... right through both groups.
const RAW_GROUPS = navLinks.find((item) => item.dropdown)?.dropdown ?? [];
const SERVICE_GROUPS = RAW_GROUPS.map((group, g) => {
  const before = RAW_GROUPS.slice(0, g).reduce((sum, earlier) => sum + earlier.items.length, 0);
  return { ...group, items: group.items.map((service, i) => ({ ...service, number: before + i + 1 })) };
});
const SERVICE_COUNT = SERVICE_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

const two = (n) => String(n).padStart(2, "0");

// How the two halves move. "closed" is where they come from and go back to.
const DOOR = { duration: 0.8, ease: [0.76, 0, 0.24, 1] };
const FROM_TOP = { closed: { y: "-100%" }, open: { y: 0 } }; //       stage (desktop)
const FROM_BOTTOM = { closed: { y: "100%" }, open: { y: 0 } }; //     links (desktop)
const FROM_RIGHT = { closed: { x: "100%" }, open: { x: 0 } }; //      links (phones)

/* ---------------------------------------------------------------- Stage */

// Huge number drawn as an outline only, used as decoration on the stage.
const OUTLINE =
  "pointer-events-none absolute font-display font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.2)]";

// Small label above a stage heading:  ◆ ──── SERVICES
function StageLabel({ children }) {
  return (
    <p className="flex items-center gap-3 font-code text-[11px] font-semibold uppercase tracking-[0.24em] text-white">
      <span aria-hidden className="h-2 w-2 rotate-45 bg-lilac" />
      <span aria-hidden className="h-px w-12 bg-gradient-to-r from-lilac to-white/10" />
      {children}
    </p>
  );
}

// Every scene on the stage fades up into place and fades out upwards.
const sceneMotion = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.08 } },
  exit: { opacity: 0, y: -18, transition: { duration: 0.2 } },
};

// Stage scene for "Services": all services, numbered, in their two groups.
function ServicesScene({ onClose }) {
  return (
    <m.div
      {...sceneMotion}
      className="absolute inset-0 flex flex-col px-[4.5vw] pb-[4.5rem] pt-[min(8rem,14svh)]"
    >
      {/* how many services there are, as decoration in the free corner (tall screens only) */}
      <span
        aria-hidden
        className={`${OUTLINE} bottom-20 right-[3vw] text-[clamp(7rem,min(13vw,24svh),13rem)] [@media(max-height:759px)]:hidden`}
      >
        {two(SERVICE_COUNT)}
      </span>

      <StageLabel>
        {SERVICES} <span className="text-white/50">/ {two(SERVICE_COUNT)}</span>
      </StageLabel>
      <h2 className="mt-5 font-display text-[clamp(2rem,min(3.6vw,6.4svh),3.6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
        What can we <span className="block text-lilac">build for you?</span>
      </h2>

      {/* min-h-0 + overflow: on a very short screen the lists scroll inside the
          stage, and the mask fades them out at the bottom edge.
          :has() rule: while one service is under the mouse, the others step back. */}
      <m.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.12 } } }}
        className="relative mt-[min(3rem,5svh)] grid min-h-0 flex-1 grid-cols-2 content-start gap-x-[3vw] overflow-y-auto pb-10 [mask-image:linear-gradient(to_bottom,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&:has(a:hover)_a:not(:hover)]:opacity-45"
      >
        {SERVICE_GROUPS.map((group) => (
          <div key={group.category}>
            <p className="flex items-center justify-between border-b border-white/30 pb-3 font-code text-[11px] uppercase tracking-[0.18em] text-lilac">
              <span>{group.category}</span>
              <span className="text-white/50">{two(group.items.length)}</span>
            </p>
            <ul>
              {group.items.map((service) => (
                  <m.li
                    key={service.text}
                    variants={{
                      hidden: { opacity: 0, y: 14 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                    }}
                  >
                    <Link
                      href={service.to}
                      onClick={onClose}
                      className="group/row relative flex items-center gap-4 border-b border-white/12 py-[min(0.9rem,1.5svh)] transition-opacity duration-300"
                    >
                      <span className="font-code text-[11px] text-white/45 transition-colors duration-300 group-hover/row:text-lilac">
                        {two(service.number)}
                      </span>
                      <span className="font-display text-[clamp(1rem,min(1.35vw,2.6svh),1.35rem)] tracking-[-0.01em] transition-[transform,color] duration-500 ease-out-expo group-hover/row:translate-x-2 group-hover/row:text-lilac">
                        {service.text}
                      </span>
                      <FiArrowUpRight
                        aria-hidden
                        className="ml-auto shrink-0 -translate-x-3 translate-y-1 text-lg text-lilac opacity-0 transition-all duration-500 ease-out-expo group-hover/row:translate-x-0 group-hover/row:translate-y-0 group-hover/row:opacity-100"
                      />
                      {/* line that draws itself under the row */}
                      <span
                        aria-hidden
                        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-lilac transition-transform duration-500 ease-out-expo group-hover/row:scale-x-100"
                      />
                    </Link>
                  </m.li>
              ))}
            </ul>
          </div>
        ))}
      </m.div>
    </m.div>
  );
}

// Stage scene for a page link: its number (outlined, huge), its name and one line about it.
function PageScene({ item, index, current, onClose }) {
  return (
    <m.div
      {...sceneMotion}
      className="absolute inset-0 flex flex-col justify-end px-[4.5vw] pb-28 pt-[min(8rem,14svh)]"
    >
      <span aria-hidden className={`${OUTLINE} right-[3vw] top-[13svh] text-[clamp(10rem,min(24vw,46svh),24rem)]`}>
        {two(index + 1)}
      </span>

      <StageLabel>
        {two(index + 1)} <span className="text-white/50">/ {two(navLinks.length)}</span>
      </StageLabel>
      <h2 className="mt-5 font-display text-[clamp(3.4rem,min(8.5vw,16svh),8.5rem)] font-medium leading-[0.92] tracking-[-0.05em]">
        {item.text}
      </h2>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">{BLURBS[item.text]}</p>

      <div className="mt-8 flex h-[3.25rem] items-center">
        {current ? (
          <span className="inline-flex items-center gap-3 font-code text-[11px] uppercase tracking-[0.2em] text-lilac">
            <span className="relative grid h-2.5 w-2.5 place-items-center">
              <span className="animate-ripple absolute h-full w-full rounded-full bg-lilac" />
              <span className="h-2 w-2 rounded-full bg-lilac" />
            </span>
            You are here
          </span>
        ) : (
          <PillButton href={item.to} variant="light" onClick={onClose} className="!py-2.5 !pl-7 !text-base">
            Open {item.text.toLowerCase()}
          </PillButton>
        )}
      </div>
    </m.div>
  );
}

/* ----------------------------------------------------------------- Menu */

function NavMenu({ onClose }) {
  const pathname = usePathname();
  const isDesktop = useIsDesktop(); // wide enough for the two halves

  // Which link is the page that is open right now?
  const isCurrent = (item) =>
    item.dropdown
      ? item.dropdown.some((group) => group.items.some((service) => service.to === pathname))
      : item.to === pathname || (item.to === "/" && HOME_ROUTES.has(pathname));
  const currentText = navLinks.find(isCurrent)?.text ?? navLinks[0].text;

  // The link shown on the stage: the open page at first, then the last one the mouse was on.
  const [active, setActive] = useState(currentText);
  // Phones: is the list under "Services" open?
  const [listOpen, setListOpen] = useState(false);

  // Keyboard: Enter on "Services" moves the focus on to its list on the stage.
  const stageRef = useRef(null);
  const focusList = useRef(false);
  useEffect(() => {
    if (!focusList.current || active !== SERVICES) return undefined;
    focusList.current = false;
    const frame = requestAnimationFrame(() => stageRef.current?.querySelector("a")?.focus());
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const activeIndex = navLinks.findIndex((item) => item.text === active);
  const activeItem = navLinks[activeIndex];

  // Big link text. Desktop: the highlighted one is plum, the others step back.
  const linkClass = (isActive) =>
    `group flex w-full items-center gap-4 py-1.5 text-left font-display text-[clamp(2rem,min(9vw,6.4svh),3.4rem)] leading-[1.05] tracking-[-0.035em] transition-colors duration-300 lg:text-[clamp(2.2rem,min(4.2vw,7.6svh),4.2rem)] ${
      isActive ? "text-plum" : "text-ink lg:text-ink/40"
    }`;
  const labelClass = (isActive) =>
    `flex items-center gap-4 transition-transform duration-500 ease-out-expo ${isActive ? "lg:translate-x-3" : ""}`;
  // small dot after the name of the page that is open
  const hereDot = <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-orchid" />;
  // arrow at the end of the highlighted link; `away` is where it waits while hidden
  const arrowClass = (isActive, away = "-translate-x-4") =>
    `ml-auto hidden shrink-0 text-[0.5em] text-orchid transition-all duration-500 ease-out-expo lg:block ${
      isActive ? "opacity-100" : `${away} opacity-0`
    }`;

  return (
    <m.div
      data-nav-surface
      data-lenis-prevent
      className="fixed inset-0 z-40 font-body"
      initial="closed"
      animate="open"
      exit="closed"
    >
      {/* dims the page while the halves are still on their way */}
      <m.div
        aria-hidden
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 bg-ink/35"
      />

      {/* ------------------------------------------------ The links
          (first in the code, so the keyboard reaches them before the stage) */}
      <m.div
        variants={isDesktop ? FROM_BOTTOM : FROM_RIGHT}
        transition={DOOR}
        className="absolute inset-y-0 right-0 w-full overflow-y-auto bg-cloud [scrollbar-width:none] lg:w-[44%] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative flex min-h-full flex-col overflow-hidden px-6 pb-8 pt-28 sm:px-10 lg:px-[4.5vw] lg:pb-10 lg:pt-[min(8rem,14svh)] max-lg:[@media(max-height:680px)]:pb-6 max-lg:[@media(max-height:680px)]:pt-24">
          {/* soft orchid glow in the corner (a gradient, not a blur filter) */}
          <div
            aria-hidden
            className="blob pointer-events-none absolute -bottom-56 -right-56 h-[38rem] w-[38rem] [--blob:rgba(185,138,198,0.38)]"
          />

          <div className="relative flex items-center justify-between font-code text-[11px] uppercase tracking-[0.24em] text-ink-mute">
            <span>Menu</span>
            <span className="hidden lg:block">Esc to close</span>
          </div>

          <m.ul
            className="relative mt-5 lg:mt-[min(2rem,3.5svh)]"
            variants={{ closed: {}, open: { transition: { staggerChildren: 0.07, delayChildren: 0.4 } } }}
          >
            {navLinks.map((item, i) => {
              const isActive = active === item.text;
              const current = isCurrent(item);

              return (
                <m.li
                  key={item.text}
                  variants={{
                    closed: { opacity: 0, x: 60 },
                    open: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
                  }}
                >
                  {!item.dropdown ? (
                    <Link
                      href={item.to}
                      onClick={onClose}
                      onMouseEnter={() => setActive(item.text)}
                      aria-current={current ? "page" : undefined}
                      className={linkClass(isActive)}
                    >
                      <span className="w-6 shrink-0 font-code text-[11px] tracking-normal text-orchid">{two(i + 1)}</span>
                      <span className={labelClass(isActive)}>
                        {item.text}
                        {current && hereDot}
                      </span>
                      <FiArrowUpRight aria-hidden className={arrowClass(isActive)} />
                    </Link>
                  ) : (
                    <>
                      {/* Desktop: shows the list on the stage. Phones: opens it underneath. */}
                      <button
                        type="button"
                        aria-expanded={isDesktop ? isActive : listOpen}
                        onMouseEnter={() => setActive(item.text)}
                        onClick={(event) => {
                          // event.detail is 0 when the button was "clicked" with the keyboard
                          focusList.current = event.detail === 0;
                          setActive(item.text);
                          setListOpen((value) => !value);
                        }}
                        className={linkClass(isActive)}
                      >
                        <span className="w-6 shrink-0 font-code text-[11px] tracking-normal text-orchid">{two(i + 1)}</span>
                        <span className={labelClass(isActive)}>
                          {item.text}
                          {current && hereDot}
                        </span>
                        {/* phones: chevron that turns when the list opens */}
                        <HiChevronDown
                          aria-hidden
                          className={`ml-auto shrink-0 text-[0.7em] text-orchid transition-transform duration-300 lg:hidden ${
                            listOpen ? "rotate-180" : ""
                          }`}
                        />
                        {/* desktop: points at the stage, where the list is */}
                        <FiArrowLeft aria-hidden className={arrowClass(isActive, "translate-x-4")} />
                      </button>

                      <AnimatePresence initial={false}>
                        {listOpen && !isDesktop && (
                          <m.div
                            className="overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                          >
                            <div className="mb-4 mt-3 rounded-xl bg-plum p-6 text-white">
                              {SERVICE_GROUPS.map((group) => (
                                <div key={group.category} className="[&+div]:mt-7">
                                  <p className="flex items-center justify-between border-b border-white/30 pb-2.5 font-code text-[11px] uppercase tracking-[0.18em] text-lilac">
                                    <span>{group.category}</span>
                                    <span className="text-white/50">{two(group.items.length)}</span>
                                  </p>
                                  <ul>
                                    {group.items.map((service) => (
                                      <li key={service.text}>
                                        <Link
                                          href={service.to}
                                          onClick={onClose}
                                          className="flex items-center justify-between gap-4 border-b border-white/12 py-3 text-[15px] text-white/90"
                                        >
                                          {service.text}
                                          <FiArrowUpRight aria-hidden className="shrink-0 text-white/50" />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </m.li>
              );
            })}
          </m.ul>

          <m.div
            className="relative mt-auto pt-8 sm:pt-10"
            variants={{ closed: { opacity: 0 }, open: { opacity: 1, transition: { delay: 0.9, duration: 0.6 } } }}
          >
            <PillButton href={site.contactPage} onClick={onClose} className="!py-2.5 !pl-7 !text-base">
              Start a project
            </PillButton>
            {/* on desktop these are on the stage */}
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-5 text-sm text-ink-soft lg:hidden">
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-plum">
                {site.email}
              </a>
              <a href={site.phoneHref} className="transition-colors hover:text-plum">
                {site.phone}
              </a>
            </div>
          </m.div>
        </div>
      </m.div>

      {/* ------------------------------------------------ The stage (desktop) */}
      {isDesktop && (
        <m.div
          ref={stageRef}
          variants={FROM_TOP}
          transition={DOOR}
          className="absolute inset-y-0 left-0 w-[56%] overflow-hidden bg-plum text-white"
        >
          {/* Decoration: gradient blobs (no blur filter) drifting as CSS animations */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="blob animate-drift absolute -left-[18rem] -top-[20rem] h-[52rem] w-[52rem] [--blob:rgba(139,71,155,0.55)] [--drift-x:50px] [--drift-y:40px] [--drift-time:16s]"
            />
            <div
              className="blob animate-drift absolute -bottom-[24rem] -right-[12rem] h-[46rem] w-[46rem] [--blob:rgba(185,138,198,0.25)] [--drift-x:-60px] [--drift-y:-20px] [--drift-time:20s]"
            />
          </div>

          <AnimatePresence initial={false}>
            {active === SERVICES ? (
              <ServicesScene key="services" onClose={onClose} />
            ) : (
              <PageScene
                key={activeItem.text}
                item={activeItem}
                index={activeIndex}
                current={isCurrent(activeItem)}
                onClose={onClose}
              />
            )}
          </AnimatePresence>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-x-8 border-t border-white/15 px-[4.5vw] py-5 text-sm text-white/70">
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
              {site.email}
            </a>
            <a href={site.phoneHref} className="transition-colors hover:text-white">
              {site.phone}
            </a>
            {/* only where it fits on the same line */}
            <span className="hidden font-code text-[11px] uppercase tracking-[0.16em] text-white/50 xl:block">{site.location}</span>
          </div>
        </m.div>
      )}
    </m.div>
  );
}

export default NavMenu;
