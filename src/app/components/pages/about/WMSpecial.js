"use client";

/* "What makes us special" - a scroll scene that acts out its own heading,
   "Where creativity meets technology".

   The screen stays in place while you scroll (the part between the two
   SCENE comments below) and this happens, with no pause anywhere:
     1. two circles, "Creativity" on the left and "Technology" on the right,
        travel in from the sides of the screen. A pen curve draws itself in
        the first one, lines of code type themselves in the second one.
     2. they touch, then slide over each other. The part where they overlap
        lights up and shows "HTS": that is where we work.
     3. on desktop, the sentence under them inks in word by word.
   After that the page moves on and the three short points rise in.

   No pinned scene when it cannot work: animations turned off in the system,
   or a screen that is too low for it (a phone held sideways). Then the same
   content is shown as a plain block (SpecialStatic). */

import { useRef, useState } from "react";
import {
  m,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Reveal,
  RevealGroup,
  RevealItem,
  ScrollFillText,
  SplitWords,
  usePauseOffscreen,
  useScrollRange,
} from "../../layouts/ui/Motion";
import { Eyebrow, Wrap } from "../home/ui";
import { special } from "./data";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";

/* ------------------------------------------------------------- Settings */

// Part of the pinned scroll (0..1) at which the two circles touch. Before
// it they travel towards each other, after it they slide over each other.
const TOUCH = 0.55;
// How far each circle's centre ends up from the middle, as a share of the
// circle's width. 0.5 would be "just touching"; smaller = more overlap.
const NEAR = 0.32;

/* Sizes. Everything in the scene is measured from these two:
     --d    width of a circle
     --far  how far from the middle each circle starts */
const SIZES =
  "[--d:min(38svh,54vw)] [--far:56vw] sm:[--d:min(36svh,44vw)] sm:[--far:52vw] lg:[--d:min(40svh,27vw)] lg:[--far:33vw]";

// A box as large as a circle, sitting exactly in the middle of the stage.
const AT_CENTRE =
  "absolute left-1/2 top-1/2 -ml-[calc(var(--d)/2)] -mt-[calc(var(--d)/2)] h-[var(--d)] w-[var(--d)]";

const HEADING =
  "font-display font-medium leading-[1.04] tracking-[-0.035em] text-ink text-[clamp(2.1rem,min(4.6vw,8svh),4.1rem)]";

const SENTENCE = "font-display leading-[1.4] tracking-[-0.015em] text-ink";

/* --------------------------------------------------------------- Pieces */

// Label + heading, centred. Shared by the scene and the plain version.
function Head() {
  return (
    <div className="text-center">
      <Reveal>
        {/* phones: no dash and tighter letters, so the label stays on one line */}
        <Eyebrow
          index="03"
          className="max-sm:[&>span:last-child]:tracking-[0.18em] max-sm:[&>span:nth-child(2)]:hidden"
        >
          What makes us special
        </Eyebrow>
      </Reveal>
      {/* phones: narrow enough that it always breaks after "creativity" */}
      <SplitWords
        as="h2"
        parts={special.heading}
        className={`mt-4 max-sm:mx-auto max-sm:max-w-[9.5em] lg:mt-5 ${HEADING}`}
      />
    </div>
  );
}

// The three short points.
function Points({ className = "" }) {
  return (
    <RevealGroup
      stagger={0.12}
      className={`grid grid-cols-1 gap-7 border-t border-plum/15 pt-9 md:grid-cols-3 md:gap-8 lg:gap-12 lg:pt-11 ${className}`}
    >
      {special.points.map(({ icon: Icon, title, text }) => (
        <RevealItem key={title} className="group flex items-start gap-4 md:flex-col lg:flex-row">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-cloud text-lg text-plum transition-colors duration-500 group-hover:border-plum group-hover:bg-plum group-hover:text-white">
            <Icon aria-hidden />
          </span>
          <div>
            <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.01em] text-ink">{title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{text}</p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

// One word of the sentence: pale at first, full colour once `progress` has passed `range`.
function FillWord({ progress, range, accent, children }) {
  const opacity = useScrollRange(progress, range, [0.18, 1]);
  return (
    <m.span style={{ opacity }} className={accent ? "text-orchid" : undefined}>
      {children}{" "}
    </m.span>
  );
}

// The sentence, inked in by the scene: word by word while `progress` runs from `from` to `to`.
function FillLine({ text, progress, from, to, className = "" }) {
  const words = text.split(" ").filter(Boolean);
  const step = (to - from) / words.length;

  return (
    <p className={className}>
      {words.map((raw, i) => (
        <FillWord
          key={i}
          progress={progress}
          range={[from + i * step, from + (i + 1) * step]}
          accent={raw.startsWith("*")}
        >
          {raw.replaceAll("*", "")}
        </FillWord>
      ))}
    </p>
  );
}

// Dotted ring around a circle with one dot riding on it. It turns with the scroll.
function Ring({ rotate, ring, dot }) {
  return (
    <m.div style={{ rotate }} className="absolute -inset-3 lg:-inset-4">
      <svg viewBox="0 0 100 100" fill="none" className="h-full w-full overflow-visible">
        <circle cx="50" cy="50" r="49.6" strokeWidth="0.45" strokeDasharray="0.45 2.3" strokeLinecap="round" className={ring} />
      </svg>
      <span className={`absolute left-1/2 top-0 -ml-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full ${dot}`} />
    </m.div>
  );
}

// "Creativity": a curve as a designer draws it with the pen tool. `draw` (0..1) draws the line.
function PenCurve({ draw }) {
  return (
    <svg viewBox="0 0 120 64" fill="none" className="w-[46%] overflow-visible">
      {/* the two handles of the curve */}
      <path d="M10 50 L34 12 M110 14 L86 52" strokeWidth="1" strokeDasharray="2 3" className="stroke-orchid-soft" />
      <m.path
        d="M10 50 C 34 12, 52 6, 60 32 S 86 52, 110 14"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-orchid"
        style={{ pathLength: draw }}
      />
      <circle cx="34" cy="12" r="3" className="fill-orchid" />
      <circle cx="86" cy="52" r="3" className="fill-orchid" />
      {/* the two end points */}
      <rect x="6" y="46" width="8" height="8" rx="1.5" strokeWidth="1.5" className="fill-cloud stroke-plum" />
      <rect x="106" y="10" width="8" height="8" rx="1.5" strokeWidth="1.5" className="fill-cloud stroke-plum" />
    </svg>
  );
}

// "Technology": four lines of code, drawn as bars. Each line types itself
// (grows from the left) during its own part of the scroll.
const CODE_LINES = [
  { indent: "", range: [0.04, 0.26], bars: [["w-[34%]", "bg-orchid-soft"], ["w-[22%]", "bg-white/70"]] },
  { indent: "ml-[14%]", range: [0.16, 0.38], bars: [["w-[46%]", "bg-lilac"], ["w-[16%]", "bg-white/35"]] },
  { indent: "ml-[14%]", range: [0.28, 0.5], bars: [["w-[24%]", "bg-white/70"], ["w-[30%]", "bg-orchid-soft"]] },
  { indent: "", range: [0.4, 0.62], bars: [["w-[18%]", "bg-lilac"]] },
];

function CodeLine({ progress, line }) {
  const scaleX = useScrollRange(progress, line.range, [0, 1]);
  return (
    <m.div style={{ scaleX }} className={`flex origin-left gap-[5%] ${line.indent}`}>
      {line.bars.map(([width, colour]) => (
        <span key={width} className={`h-[calc(var(--d)*0.028)] rounded-full ${width} ${colour}`} />
      ))}
    </m.div>
  );
}

function CodeLines({ progress }) {
  return (
    <div className="flex w-[46%] flex-col gap-[calc(var(--d)*0.032)]">
      {CODE_LINES.map((line) => (
        <CodeLine key={line.range[0]} progress={progress} line={line} />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- Scene */

function SpecialScene() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  // Three rulers on the same block:
  //   enter  the screen is still scrolling into view
  //   pin    the screen stays in place (this drives the circles)
  //   whole  from the first pixel showing to the last one leaving
  const { scrollYProgress: enter } = useScroll({ target: trackRef, offset: ["start end", "start start"] });
  const { scrollYProgress: pin } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const { scrollYProgress: whole } = useScroll({ target: trackRef, offset: ["start end", "end start"] });

  /* Where a circle's centre is, measured from the middle of the stage:
       far x var(--far)  +  near x var(--d)
     Up to TOUCH the first part shrinks to nothing (the circle travels in),
     after TOUCH the second part shrinks from 0.5 to NEAR (the overlap grows).
     Left circle = that distance to the left, right circle = to the right.
     The movement starts with the first pixel of the pin and ends with the last. */
  const far = useTransform(pin, [0, TOUCH, 1], [1, 0, 0]);
  const near = useTransform(pin, [0, TOUCH, 1], [0, 0.5, NEAR]);
  const farLeft = useTransform(far, (v) => -v);
  const nearLeft = useTransform(near, (v) => -v);
  // from the left circle to the right one = twice the distance
  const farAcross = useTransform(far, (v) => v * 2);
  const nearAcross = useTransform(near, (v) => v * 2);

  const leftMove = useMotionTemplate`translateX(calc(var(--far) * ${farLeft} + var(--d) * ${nearLeft}))`;
  const rightMove = useMotionTemplate`translateX(calc(var(--far) * ${far} + var(--d) * ${near}))`;
  const acrossMove = useMotionTemplate`translateX(calc(var(--far) * ${farAcross} + var(--d) * ${nearAcross}))`;

  // While they overlap, what is inside each circle moves out of the way.
  const leftInside = useTransform(pin, [0, TOUCH, 1], ["0%", "0%", "-17%"]);
  const rightInside = useTransform(pin, [0, TOUCH, 1], ["0%", "0%", "17%"]);

  // The pen curve draws itself while the circles travel.
  const draw = useScrollRange(pin, [0.04, 0.6], [0, 1]);

  // Rings turn all the way through, in opposite directions (like two gears).
  const spinLeft = useTransform(whole, [0, 1], [-80, 220]);
  const spinRight = useTransform(whole, [0, 1], [80, -220]);

  // The stage grows a little and fades in while the screen arrives.
  const stageScale = useTransform(enter, [0, 1], [0.78, 1]);
  const stageOpacity = useScrollRange(enter, [0.1, 0.7], [0, 1]);

  // "HTS" appears once the overlap is wide enough to hold it.
  const markOpacity = useScrollRange(pin, [0.72, 0.9], [0, 1]);
  const markScale = useScrollRange(pin, [0.72, 1], [0.5, 1]);
  const [met, setMet] = useState(false);
  useMotionValueEvent(pin, "change", (value) => {
    const next = value > 0.9;
    setMet((current) => (current === next ? current : next));
  });

  // The pulse is the only endless animation here: stop it while off screen.
  usePauseOffscreen(sectionRef);

  return (
    <section ref={sectionRef} id="special" className="relative">
      {/* SCENE: the tall block is the scroll distance, the screen inside it stays put */}
      <div ref={trackRef} className="relative h-[210svh] lg:h-[240svh]">
        <div
          className={`sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-5 overflow-hidden px-5 pb-6 pt-20 lg:gap-6 lg:pb-8 lg:pt-[5.5rem] ${SIZES}`}
        >
          <Head />

          {/* The stage */}
          <m.div
            aria-hidden
            style={{ scale: stageScale, opacity: stageOpacity }}
            className="relative h-[calc(var(--d)+2rem)] w-full shrink-0 lg:h-[calc(var(--d)+2.5rem)]"
          >
            {/* soft glow behind everything (a gradient, not a blur filter) */}
            <div className="blob absolute left-1/2 top-1/2 -ml-[calc(var(--d)*1.5)] -mt-[calc(var(--d)*0.85)] h-[calc(var(--d)*1.7)] w-[calc(var(--d)*3)] [--blob:rgba(185,138,198,0.24)]" />

            {/* the line between the two, with the word on it. The circles
                are above it, so they swallow it as they close in. */}
            <div className="absolute left-1/2 top-1/2 -ml-[var(--far)] w-[calc(var(--far)*2)] border-t border-dashed border-plum/30" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border border-line bg-cloud px-4 py-1.5 font-code text-[11px] font-semibold uppercase tracking-[0.2em] text-plum">
              {special.link}
            </span>

            {/* Left circle: creativity */}
            <m.div style={{ transform: leftMove }} className={`${AT_CENTRE} z-10 will-change-transform`}>
              <div className="absolute inset-0 rounded-full border border-orchid-soft/60 bg-gradient-to-br from-cloud via-petal to-lilac shadow-[0_40px_80px_-45px_rgba(139,71,155,0.6)]" />
              <m.div
                style={{ x: leftInside }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-[7%]"
              >
                <PenCurve draw={draw} />
                <span className="font-display text-[calc(var(--d)*0.092)] font-medium leading-none tracking-[-0.02em] text-plum">
                  {special.left}
                </span>
              </m.div>
            </m.div>

            {/* Right circle: technology */}
            <m.div style={{ transform: rightMove }} className={`${AT_CENTRE} z-10 will-change-transform`}>
              <div className="absolute inset-0 overflow-hidden rounded-full bg-plum shadow-[0_40px_80px_-45px_rgba(75,33,93,0.75)]">
                {/* dot grid */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1.5px)] bg-[size:16px_16px]" />
              </div>
              <m.div
                style={{ x: rightInside }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-[7%]"
              >
                <CodeLines progress={pin} />
                <span className="font-display text-[calc(var(--d)*0.092)] font-medium leading-none tracking-[-0.02em] text-white">
                  {special.right}
                </span>
              </m.div>
            </m.div>

            {/* The two rings, above both circles */}
            <m.div style={{ transform: leftMove }} className={`${AT_CENTRE} z-20 will-change-transform`}>
              <Ring rotate={spinLeft} ring="stroke-orchid" dot="bg-orchid" />
            </m.div>
            <m.div style={{ transform: rightMove }} className={`${AT_CENTRE} z-20 will-change-transform`}>
              <Ring rotate={spinRight} ring="stroke-plum" dot="bg-plum" />
            </m.div>

            {/* Where the two overlap. The outer box sits on the left circle and
                cuts off everything outside it; the disc inside sits on the right
                circle. What is left is exactly the part they share. */}
            <m.div
              style={{ transform: leftMove }}
              className={`${AT_CENTRE} z-30 overflow-hidden rounded-full will-change-transform`}
            >
              <m.div
                style={{ transform: acrossMove }}
                className="absolute inset-0 rounded-full bg-gradient-to-b from-orchid-soft via-orchid to-orchid will-change-transform"
              />
            </m.div>

            {/* What they make together */}
            <m.div
              style={{ opacity: markOpacity, scale: markScale }}
              className="absolute left-1/2 top-1/2 z-40 -ml-[calc(var(--d)*0.15)] -mt-[calc(var(--d)*0.15)] grid h-[calc(var(--d)*0.3)] w-[calc(var(--d)*0.3)] place-items-center"
            >
              {met && <span className="animate-ripple absolute inset-[12%] rounded-full border border-white/70" />}
              <span className="relative font-display text-[calc(var(--d)*0.088)] font-semibold leading-none tracking-[0.04em] text-white">
                {special.mark}
              </span>
            </m.div>
          </m.div>

          {/* The sentence: inked in by the scene (desktop; phones get it after the scene) */}
          <FillLine
            text={special.quote}
            progress={pin}
            from={0.12}
            to={0.96}
            className={`hidden max-w-3xl text-center text-[clamp(1.15rem,min(1.7vw,3.2svh),1.5rem)] lg:block ${SENTENCE}`}
          />
        </div>
      </div>
      {/* /SCENE */}

      <Wrap className="relative pb-16 pt-4 lg:pb-20 lg:pt-0">
        <ScrollFillText className={`mx-auto mb-10 max-w-xl text-center text-[1.15rem] sm:text-xl lg:hidden ${SENTENCE}`} text={special.quote} />
        <Points />
      </Wrap>
    </section>
  );
}

/* --------------------------------------------- Plain version (no scene) */

function SpecialStatic() {
  return (
    <section id="special" className="relative py-16 lg:py-24">
      <Wrap>
        <Head />
        <ScrollFillText
          className={`mx-auto mt-8 max-w-3xl text-center text-[clamp(1.15rem,1.7vw,1.5rem)] ${SENTENCE}`}
          text={special.quote}
        />
        <Points className="mt-12" />
      </Wrap>
    </section>
  );
}

function WMSpecial() {
  // no scene when animations are off or the screen is too low (useMediaQuery.js)
  return usePlainVersion() ? <SpecialStatic /> : <SpecialScene />;
}

export default WMSpecial;
