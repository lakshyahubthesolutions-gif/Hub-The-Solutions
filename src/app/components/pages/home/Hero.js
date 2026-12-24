"use client";

/* Hero = one pinned scroll scene.

   The section is 340 screens-percent tall, but its content sticks to the
   screen, so while the visitor scrolls through it:

     1. the headline drifts up slowly, shrinks and fades,
     2. the floating chips fly apart at different speeds (parallax),
     3. the plum panel grows from the bottom centre until it fills the screen,
     4. the panel's own content then slides in,
     5. the next section slides over the panel at full speed while the panel
        only drifts up slowly (two speeds).

   Steps 1-4 are driven by `progress`, step 5 by `cover` (both go 0 -> 1). */

import { useRef, useState } from "react";
import {
  easeInOut,
  m,
  useMotionTemplate,
  useMotionValue,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTypescript } from "react-icons/si";
import { FiArrowDown, FiCheck, FiGitBranch, FiZap, FiCode, FiLifeBuoy } from "react-icons/fi";
import PillButton from "../../layouts/ui/PillButton";
import {
  EASE,
  Magnetic,
  SplitWords,
  usePauseOffscreen,
  useScrollRange,
  useVideoOnDemand,
} from "../../layouts/ui/Motion";
import { Eyebrow, Wrap } from "./ui";
import { routes } from "./data";

/* ------------------------------------------------------------------ Data */

// Code shown in the editor mock-up. One entry per line: [text, colour class]
const K = "text-orchid"; // keyword
const F = "text-plum font-semibold"; // function / component
const S = "text-[#A0527B]"; // string
const P = "text-ink-mute"; // punctuation
const T = "text-ink"; // plain

const CODE = [
  [["export default ", K], ["function ", K], ["Product", F], ["() {", P]],
  [["  const ", K], ["idea", T], [" = ", P], ["useYourVision", F], ["();", P]],
  [["  return ", K], ["(", P]],
  [["    <", P], ["Launch", F]],
  [["      design", T], ["=", P], ['"pixel-perfect"', S]],
  [["      code", T], ["=", P], ['"clean & scalable"', S]],
  [["      support", T], ["=", P], ['"long-term"', S]],
  [["    />", P]],
  [["  );", P]],
  [["}", P]],
];

const BARS = [38, 54, 46, 70, 62, 88, 100];

// How far the plum panel drifts up while the next section covers it.
// The next section travels a full screen (100vh) in the same time, so -38vh = 38% of its speed.
const SLOW_TRAVEL = "-38vh";

const PANEL_POINTS = [
  { icon: FiZap, title: "Fast delivery" },
  { icon: FiCode, title: "Clean, scalable code" },
  { icon: FiLifeBuoy, title: "Long-term support" },
];

/* Things floating around the headline (large screens only).
   depth = how far it follows the mouse, fly = where it travels while scrolling. */
const chipClass =
  "grid place-items-center rounded-xl border border-line bg-cloud shadow-[0_20px_40px_-18px_rgba(75,33,93,0.5)]";
const tagClass =
  "block whitespace-nowrap rounded-lg border border-orchid-soft bg-cloud/90 px-5 py-2.5 font-display text-base font-medium text-plum shadow-[0_20px_40px_-22px_rgba(75,33,93,0.6)]";

const FLOATERS = [
  {
    key: "react",
    pos: "left-[7%] top-[24%]",
    depth: 45,
    fly: [-260, -180],
    node: (
      <span className={`${chipClass} h-16 w-16 text-3xl text-[#149ECA]`}>
        <FaReact className="animate-spin-slow" />
      </span>
    ),
  },
  {
    key: "uiux",
    pos: "left-[4%] top-[43%]",
    depth: 62,
    fly: [-340, -30],
    node: <span className={`${tagClass} -rotate-6`}>UI / UX Design</span>,
  },
  {
    key: "ts",
    pos: "left-[16%] top-[59%]",
    depth: -30,
    fly: [-300, 70],
    node: (
      <span className={`${chipClass} h-12 w-12 text-xl text-[#3178C6]`}>
        <SiTypescript />
      </span>
    ),
  },
  {
    key: "next",
    pos: "right-[8%] top-[22%]",
    depth: -40,
    fly: [260, -170],
    node: (
      <span className={`${chipClass} h-14 w-14 text-2xl text-ink`}>
        <SiNextdotjs />
      </span>
    ),
  },
  {
    key: "apps",
    pos: "right-[4%] top-[41%]",
    depth: 55,
    fly: [340, -20],
    node: <span className={`${tagClass} rotate-6`}>Web &amp; Mobile Apps</span>,
  },
  {
    key: "node",
    pos: "right-[17%] top-[60%]",
    depth: 35,
    fly: [300, 80],
    node: (
      <span className={`${chipClass} h-14 w-14 text-2xl text-[#5A9150]`}>
        <FaNodeJs />
      </span>
    ),
  },
];

/* ------------------------------------------------------------ Small parts */

function Floater({ item, index, mouseX, mouseY, progress }) {
  const [dx, dy] = item.fly;
  const x = useTransform([mouseX, progress], ([mouse, p]) => mouse * item.depth + p * dx);
  const y = useTransform([mouseY, progress], ([mouse, p]) => mouse * item.depth + p * dy);
  const opacity = useScrollRange(progress, [0.05, 0.45], [1, 0]);

  return (
    <m.div style={{ x, y, opacity }} className={`absolute hidden lg:block ${item.pos}`}>
      {/* pop in on load */}
      <m.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.9 + index * 0.1 }}
      >
        {/* endless gentle bobbing (CSS animation, see animate-drift) */}
        <div className="animate-drift" style={{ "--drift-time": `${5 + index * 0.6}s` }}>
          {item.node}
        </div>
      </m.div>
    </m.div>
  );
}

function CodeEditor({ open }) {
  return (
    <div className="-rotate-2 rounded-xl border border-white/30 bg-cloud text-ink shadow-[0_50px_90px_-30px_rgba(20,6,28,0.8)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-orchid" />
        <span className="h-2.5 w-2.5 rounded-full bg-orchid-soft" />
        <span className="h-2.5 w-2.5 rounded-full bg-lilac" />
        <span className="ml-3 rounded-md bg-mist px-2.5 py-1 font-code text-[11px] text-ink-soft">
          product.jsx
        </span>
        <span className="ml-auto flex items-center gap-1 font-code text-[11px] text-ink-mute">
          <FiGitBranch /> main
        </span>
      </div>
      <m.pre
        className="overflow-hidden px-4 py-4 font-code text-[12px] leading-[1.75] xl:text-[13px]"
        initial="hidden"
        animate={open ? "show" : "hidden"}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
        }}
      >
        {CODE.map((line, i) => (
          <m.div
            key={i}
            className="flex"
            variants={{
              hidden: { opacity: 0, x: -14 },
              show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
            }}
          >
            <span className="mr-4 w-4 shrink-0 select-none text-right text-lilac">{i + 1}</span>
            <span>
              {line.map(([text, cls], t) => (
                <span key={t} className={cls}>
                  {text}
                </span>
              ))}
              {i === CODE.length - 1 ? (
                <span className="animate-caret ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[3px] bg-orchid" />
              ) : null}
            </span>
          </m.div>
        ))}
      </m.pre>
    </div>
  );
}

function GrowthCard({ open }) {
  return (
    <div className="rotate-3 rounded-xl border border-white/15 bg-[#5f3472]/95 p-4 text-white shadow-[0_30px_60px_-20px_rgba(20,6,28,0.8)]">
      <div className="flex items-center justify-between font-code text-[10px] uppercase tracking-[0.16em] text-white/60">
        <span>Growth</span>
        <span className="rounded-sm bg-white/15 px-2 py-0.5 text-white">Live</span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-1.5">
        {BARS.map((h, i) => (
          <m.span
            key={i}
            className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-orchid to-lilac"
            style={{ height: `${h}%` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: open ? 1 : 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: open ? 0.5 + i * 0.08 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Hero */

function Hero() {
  const introRef = useRef(null);
  const coverRef = useRef(null);

  // 0 at the top of the page, 1 when the plum panel has opened and shown its content
  const { scrollYProgress: progress } = useScroll({
    target: introRef,
    offset: ["start start", "end end"],
  });

  // 0 when the next section starts to rise from the bottom, 1 when it covers the screen
  const { scrollYProgress: cover } = useScroll({
    target: coverRef,
    offset: ["start end", "end end"],
  });

  /* 1. Headline: moves slower than the page, shrinks, fades */
  const textY = useScrollRange(progress, [0, 0.7], ["0vh", "-18vh"]);
  const textScale = useScrollRange(progress, [0, 0.7], [1, 0.84]);
  const textOpacity = useScrollRange(progress, [0.04, 0.42], [1, 0]);
  const blobScale = useTransform(progress, [0, 1], [1, 1.5]);

  /* 3. Panel: `closed` goes 1 -> 0 while it opens. The clip-path insets are
        multiplied by it, so at 0 the panel covers the whole screen.
        --hero-top / --hero-side / --hero-radius are set on the sticky wrapper. */
  const closed = useTransform(progress, [0, 0.72], [1, 0], { ease: easeInOut });
  const clipPath = useMotionTemplate`inset(calc(${closed} * var(--hero-top)) calc(${closed} * var(--hero-side)) 0px calc(${closed} * var(--hero-side)) round calc(${closed} * var(--hero-radius)) calc(${closed} * var(--hero-radius)) 0px 0px)`;
  const mediaScale = useTransform(closed, [1, 0], [1.4, 1]);
  const peekOpacity = useScrollRange(progress, [0, 0.16], [1, 0]);

  /* 4. Panel content */
  const contentOpacity = useScrollRange(progress, [0.5, 0.74], [0, 1]);
  const contentY = useScrollRange(progress, [0.5, 0.8], [70, 0]);
  const [panelOpen, setPanelOpen] = useState(false);
  useMotionValueEvent(progress, "change", (value) => {
    const next = value > 0.56;
    setPanelOpen((current) => (current === next ? current : next));
  });

  /* 5. Two speeds: the next section slides over the panel at full scroll speed,
        while the panel itself only drifts up by SLOW_TRAVEL of a screen (and
        dims a little), so it is covered before it has scrolled away. */
  const slowY = useTransform(cover, [0, 1], ["0vh", SLOW_TRAVEL]);
  const shade = useTransform(cover, [0, 1], [0, 0.45]);

  /* Mouse position (-0.5 .. 0.5), smoothed, for the floating chips */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 55, damping: 18 });
  const mouseY = useSpring(rawY, { stiffness: 55, damping: 18 });

  const onMouseMove = (e) => {
    rawX.set(e.clientX / window.innerWidth - 0.5);
    rawY.set(e.clientY / window.innerHeight - 0.5);
  };

  /* Nothing in the hero runs once it has scrolled away: the video is paused
     and the endless CSS animations are stopped (data-paused, see globals.css). */
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const onScreen = useInView(sectionRef, { margin: "150px 0px" });
  usePauseOffscreen(sectionRef);

  /* The background video is only decoration, so it is not part of the first
     load: it is downloaded when the visitor first does something, and then
     fades in (see useVideoOnDemand in Motion.js). */
  const videoShown = useVideoOnDemand(videoRef, onScreen);

  return (
    <section ref={sectionRef} id="top" onMouseMove={onMouseMove} className="relative h-[340svh]">
      {/* Invisible rulers the scroll animations are measured against:
          the first 240 = the hero scene, the last 100 = the next section covering it */}
      <div ref={introRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[240svh]" />
      <div ref={coverRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]" />

      <div className="sticky top-0 h-[100svh] overflow-hidden [--hero-radius:12px] [--hero-side:5%] [--hero-top:80%] sm:[--hero-side:14%] lg:[--hero-side:27%] lg:[--hero-top:76%]">
        {/* Background: drifting colour blobs */}
        <m.div aria-hidden style={{ scale: blobScale }} className="pointer-events-none absolute inset-0">
          <div
            className="blob animate-drift absolute -right-[21.5rem] -top-[13.5rem] h-[61rem] w-[61rem] [--blob:rgba(139,71,155,0.25)] [--drift-x:-50px] [--drift-y:40px] [--drift-time:16s]"
          />
          <div
            className="blob animate-drift absolute -left-[22.5rem] top-[calc(33.333%-12.5rem)] h-[53rem] w-[53rem] [--blob:rgba(217,191,225,0.7)] [--drift-x:60px] [--drift-y:-30px] [--drift-time:19s]"
          />
        </m.div>

        {/* Floating chips */}
        {FLOATERS.map((item, index) => (
          <Floater
            key={item.key}
            item={item}
            index={index}
            mouseX={mouseX}
            mouseY={mouseY}
            progress={progress}
          />
        ))}

        {/* ---------------------------------------------------- Headline */}
        <m.div
          style={{ y: textY, scale: textScale, opacity: textOpacity }}
          className="absolute inset-x-0 top-0 flex h-[var(--hero-top)] origin-center flex-col items-center justify-center px-5 pb-10 pt-24 text-center lg:pb-14"
        >
          {/* The headline, text and buttons come in with CSS animations
              (animate-word-in / animate-rise-in), so they start at the first paint. */}
          <SplitWords
            as="h1"
            css
            delay={0.05}
            stagger={0.07}
            parts={[
              ["We build digital products", ""],
              ["that scale.", "text-orchid"],
            ]}
            className="mx-auto max-w-[17ch] font-display text-[clamp(2.5rem,min(6vw,9.4svh),5.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink"
          />

          <p className="animate-rise-in mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg lg:text-xl">
            End-to-end web development, from idea to launch.
          </p>

          <div
            className="animate-rise-in mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 [--in-delay:0.2s]"
          >
            <Magnetic>
              <PillButton href={routes.contact} className="!py-2.5 !pl-7 !text-base">
                Start a project
              </PillButton>
            </Magnetic>
            <Magnetic strength={0.2}>
              <PillButton href="#work" variant="ghost" className="!py-2.5 !pl-7 !text-base">
                See our work
              </PillButton>
            </Magnetic>
          </div>
        </m.div>

        {/* ------------------------------------------------------- Panel */}
        <m.div style={{ clipPath }} className="animate-panel-in absolute inset-0 z-20 bg-plum text-white">
          {/* Moving texture (existing code video, tinted plum) */}
          <m.video
            ref={videoRef}
            aria-hidden
            style={{ scale: mediaScale, y: slowY }}
            loop
            muted
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover mix-blend-screen grayscale transition-opacity duration-1000 ${
              videoShown ? "opacity-45" : "opacity-0"
            }`}
          >
            <source src="/images/homebgv.mp4" type="video/mp4" />
          </m.video>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum via-plum/75 to-plum/55" />
          <div aria-hidden className="blob absolute -right-[21rem] -top-[15rem] h-[62rem] w-[62rem] [--blob:rgba(139,71,155,0.5)]" />

          {/* What you see while the panel is still a small card */}
          <m.div
            style={{ opacity: peekOpacity }}
            className="absolute inset-x-0 bottom-0 flex h-[calc(100%-var(--hero-top))] flex-col items-center justify-center gap-3"
          >
            <span className="font-code text-[11px] uppercase tracking-[0.3em] text-white/70">
              Scroll to explore
            </span>
            <span
              className="animate-drift grid h-11 w-11 place-items-center rounded-lg border border-white/40 text-lg [--drift-y:8px] [--drift-time:1.6s]"
            >
              <FiArrowDown />
            </span>
          </m.div>

          {/* What you see once it fills the screen (inside the slow layer) */}
          <m.div style={{ y: slowY }} className="relative h-full">
            <m.div
              style={{ opacity: contentOpacity, y: contentY }}
              className="relative flex h-full items-center pt-10"
            >
              <Wrap>
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <Eyebrow tone="dark">What we build</Eyebrow>
                    <SplitWords
                      as="h2"
                      show={panelOpen}
                      parts={[
                        ["Everything your product needs,", ""],
                        ["under one roof.", "text-lilac"],
                      ]}
                      className="mt-6 font-display text-[clamp(2.1rem,min(4.8vw,8svh),4.4rem)] font-medium leading-[1.02] tracking-[-0.04em]"
                    />
                    <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
                      Design, development, SEO and support — all from one team.
                    </p>

                    <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/15 pt-7 sm:grid-cols-3">
                      {PANEL_POINTS.map(({ icon: Icon, title }) => (
                        <li key={title} className="flex items-center gap-3 sm:flex-col sm:items-start">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/12 text-lg text-lilac">
                            <Icon />
                          </span>
                          <span className="font-medium">{title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Product mock-up */}
                  <div className="relative hidden h-[min(470px,58svh)] lg:col-span-6 lg:block xl:col-span-5 xl:col-start-8">
                    <div className="absolute left-0 right-8 top-2">
                      <CodeEditor open={panelOpen} />
                    </div>
                    <div className="animate-drift absolute -right-2 bottom-4 w-[220px]">
                      <GrowthCard open={panelOpen} />
                    </div>
                    <m.div
                      className="absolute -left-4 bottom-0 flex items-center gap-3 rounded-xl bg-cloud px-4 py-3 text-ink shadow-[0_24px_50px_-20px_rgba(20,6,28,0.8)]"
                      initial={false}
                      animate={{ opacity: panelOpen ? 1 : 0, scale: panelOpen ? 1 : 0.8 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: panelOpen ? 1.3 : 0 }}
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-md bg-orchid text-white">
                        <FiCheck />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">Deployed to production</span>
                        <span className="block font-code text-[11px] text-ink-mute">build passed · just now</span>
                      </span>
                    </m.div>
                  </div>
                </div>
              </Wrap>
            </m.div>
          </m.div>

          {/* Dims the panel while the next section covers it */}
          <m.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-[#1b0a24]" />
        </m.div>
      </div>
    </section>
  );
}

export default Hero;
