"use client";

/* Our SEO process: five steps along a line that climbs like a traffic chart.

   Scroll effect (sideways): the screen stays in place while you scroll and
   the chart slides to the left, one step after another.

     line    it is drawn at the middle of the screen: what is left of the
             middle is solid (done), what is still to come is dotted
     dot     rides on the tip of the line and climbs with it
     steps   as the line reaches a step, its point fills in, a stem grows up
             from its card to the line, and the card comes forward
     bottom  the counter rolls from 01 to 05 and the line fills up

   The row starts to move with the first pixel of scrolling and stops with
   the last: there is no pause anywhere.

   Sizes are set on the scene below:
     --w       distance between two steps (= how far the chart slides per step)
     --step    how much scrolling one step takes
     --card-h  height of a card, --cw its width
     --plot-top / --hud   space kept free above the chart and below the cards

   No pinned scene when it cannot work (animations turned off in the system,
   or a phone held sideways): then the steps are shown as a simple list. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { RevealGroup, RevealItem, usePauseOffscreen } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../../home/ui";
import { process } from "./data";

/* ------------------------------------------------------------- Settings */

const STEPS = process.steps;
const COUNT = STEPS.length;

// How high the line is at each step, in % from the top of the chart
// (100 = at the bottom, 0 = at the top). One number per step.
const HEIGHTS = [86, 68, 47, 27, 6];
// Where the line comes in at the left edge and where it leaves at the right.
const LINE_START = 96;
const LINE_END = 0;

const SIZES =
  "[--card-h:12.5rem] [--cw:min(21rem,74vw)] [--hud:4.25rem] [--plot-top:5.5rem] [--step:55svh] [--w:80vw] sm:[--w:60vw] lg:[--card-h:13rem] lg:[--cw:min(25rem,38vw)] lg:[--hud:5rem] lg:[--plot-top:6.5rem] lg:[--step:75svh] lg:[--w:44vw]";

// The chart is one screen wide plus one --w for every further step. Step 0
// stands in the middle of the screen at the start, the last step at the end.
const ROW_WIDTH = `calc(100vw + var(--w) * ${COUNT - 1})`;
const stepLeft = (index) => `calc(50vw + var(--w) * ${index})`;
// The part of the screen the chart is drawn in (above the cards).
const PLOT = "absolute top-[var(--plot-top)] bottom-[calc(var(--hud)+var(--card-h))]";

const two = (n) => String(n).padStart(2, "0");
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

function Head() {
  return (
    <SectionHead
      index="04"
      eyebrow={process.label}
      parts={process.heading}
      description={process.description}
    />
  );
}

/* --------------------------------------------------------------- The line */

// One straight piece of the line, from one step to the next. The drawing is
// stretched to fit its box, so the line's thickness is fixed separately.
function Piece({ from, to, left, width, done }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute top-0 h-full overflow-visible"
      style={{ left, width }}
    >
      {done && <polygon points={`0,${from} 100,${to} 100,100 0,100`} fill="url(#seo-process-area)" />}
      <line
        x1="0"
        y1={from}
        x2="100"
        y2={to}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeWidth={done ? 3 : 2}
        strokeDasharray={done ? undefined : "1 8"}
        className={done ? "stroke-plum" : "stroke-plum/40"}
      />
    </svg>
  );
}

// The whole line. done = the solid version with the colour under it.
function Line({ done = false }) {
  return (
    <>
      <Piece from={LINE_START} to={HEIGHTS[0]} left="0px" width="50vw" done={done} />
      {HEIGHTS.slice(0, -1).map((height, index) => (
        <Piece
          key={index}
          from={height}
          to={HEIGHTS[index + 1]}
          left={stepLeft(index)}
          width="var(--w)"
          done={done}
        />
      ))}
      <Piece from={HEIGHTS[COUNT - 1]} to={LINE_END} left={stepLeft(COUNT - 1)} width="50vw" done={done} />
    </>
  );
}

/* --------------------------------------------------------------- One step */

// Where a step is right now: -1 = one step to the right of the middle
// (still to come), 0 = in the middle, 1 = one step to the left (done).
function usePlace(pin, index) {
  return useTransform(pin, (value) => value * (COUNT - 1) - index);
}

// The point on the line, its label and the stem down to the card.
function StepPoint({ index, pin }) {
  const place = usePlace(pin, index);
  // 0 -> 1 just before the line reaches the step
  const on = useTransform(place, (v) => clamp01((v + 0.3) / 0.3));
  const labelY = useTransform(on, (v) => (1 - v) * 10);

  return (
    <>
      <m.span
        style={{ scaleY: on, left: stepLeft(index), top: `${HEIGHTS[index]}%` }}
        className="absolute bottom-0 block w-px origin-bottom border-l border-dashed border-plum/45"
      />
      <span
        className="absolute h-0 w-0"
        style={{ left: stepLeft(index), top: `${HEIGHTS[index]}%` }}
      >
        <span className="absolute -left-2.5 -top-2.5 block h-5 w-5 rounded-sm border-2 border-plum bg-cloud">
          <m.span style={{ scale: on }} className="absolute inset-[3px] block rounded-xs bg-plum" />
        </span>
        <m.span
          style={{ opacity: on, y: labelY }}
          className="absolute bottom-5 right-3 whitespace-nowrap rounded-md bg-plum px-3 py-1 font-code text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
        >
          Step {two(index + 1)}
        </m.span>
      </span>
    </>
  );
}

function StepCard({ step, index, pin }) {
  const place = usePlace(pin, index);
  // 1 while the step is in the middle of the screen, 0 when it is a step away
  const focus = useTransform(place, (v) => 1 - clamp01((Math.abs(v) - 0.12) / 0.7));
  const scale = useTransform(focus, (v) => 0.9 + 0.1 * v);
  const opacity = useTransform(focus, (v) => 0.4 + 0.6 * v);
  // it rises the last bit as the line reaches it
  const y = useTransform(place, (v) => (1 - clamp01((v + 0.55) / 0.55)) * 36);

  return (
    <div
      className="absolute bottom-[var(--hud)] h-[var(--card-h)] w-[var(--cw)] -translate-x-1/2"
      style={{ left: stepLeft(index) }}
    >
      <m.article
        style={{ scale, opacity, y }}
        className="relative flex h-full origin-bottom flex-col rounded-xl border border-line bg-cloud p-5 will-change-transform lg:p-6"
      >
        {/* plum outline and shadow while the step is in the middle */}
        <m.span
          aria-hidden
          style={{ opacity: focus }}
          className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_0_2px_var(--color-plum),0_30px_60px_-34px_rgba(75,33,93,0.75)]"
        />
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-orchid">
            {two(index + 1)}
          </span>
          <span className="font-code text-[10px] uppercase tracking-[0.18em] text-ink-mute">
            Step {index + 1} of {COUNT}
          </span>
        </div>
        <h3 className="mt-4 font-display text-[1.4rem] font-medium leading-tight tracking-[-0.02em] text-ink lg:text-2xl">
          {step.title}
        </h3>
        <p className="mt-2 text-[15px] leading-[1.55] text-ink-soft">{step.description}</p>
      </m.article>
    </div>
  );
}

/* ---------------------------------------------------------------- Scene */

function ProcessScene() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  usePauseOffscreen(sectionRef); // the pulse on the tip stops while off screen

  // 0 when the scene reaches the top of the screen, 1 when it lets go again
  const { scrollYProgress: pin } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  // The chart slides one --w to the left per step.
  const slid = useTransform(pin, (v) => -v * (COUNT - 1));
  const rowMove = useMotionTemplate`translateX(calc(${slid} * var(--w)))`;

  // The tip of the line: it stays in the middle of the screen and climbs
  // from one step's height to the next.
  const tipY = useTransform(
    pin,
    HEIGHTS.map((_, index) => index / (COUNT - 1)),
    HEIGHTS.map((height) => `${height}%`)
  );

  // Counter: a column of numbers that rolls up one line per step.
  const counterY = useTransform(pin, [0, 1], ["0em", `-${COUNT - 1}em`]);
  // Line: one fifth filled on the first step, full on the last.
  const lineScale = useTransform(pin, [0, 1], [1 / COUNT, 1]);

  return (
    <section ref={sectionRef} id="process" className="relative">
      <Wrap className="pb-6 pt-20 lg:pb-8 lg:pt-28">
        <Head />
      </Wrap>

      {/* The tall block is the scroll distance; the screen inside it stays put.
          overflow-clip (not hidden): nothing may scroll this box sideways. */}
      <div
        ref={trackRef}
        className={`relative ${SIZES}`}
        style={{ height: `calc(100svh + var(--step) * ${COUNT - 1})` }}
      >
        <div className="sticky top-0 h-[100svh] overflow-clip bg-mist">
          {/* The colour under the solid line (used by every piece of it) */}
          <svg aria-hidden width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="seo-process-area" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                <stop offset="0" stopColor="#8B479B" stopOpacity="0.3" />
                <stop offset="1" stopColor="#8B479B" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Chart background: stays in place */}
          <div aria-hidden className={`pointer-events-none inset-x-0 ${PLOT}`}>
            {[0, 25, 50, 75, 100].map((top) => (
              <span
                key={top}
                className="absolute inset-x-0 block border-t border-plum/[0.08]"
                style={{ top: `${top}%` }}
              />
            ))}
            <span className="absolute left-5 top-3 font-code text-[10px] uppercase tracking-[0.22em] text-ink-mute sm:left-8 lg:left-10">
              {process.axis} ↑
            </span>
          </div>

          {/* The line that is still to come: dotted, over the whole chart */}
          <div aria-hidden className={`pointer-events-none inset-x-0 ${PLOT}`}>
            <m.div style={{ transform: rowMove, width: ROW_WIDTH }} className="relative h-full will-change-transform">
              <Line />
            </m.div>
          </div>

          {/* The line that has been drawn: solid. Only the left half of the
              screen shows it, so it ends exactly at the tip in the middle. */}
          <div aria-hidden className={`pointer-events-none left-0 w-[50vw] overflow-hidden ${PLOT}`}>
            <m.div style={{ transform: rowMove, width: ROW_WIDTH }} className="relative h-full will-change-transform">
              <Line done />
            </m.div>
          </div>

          {/* Points, stems and cards: they slide with the chart */}
          <m.div
            style={{ transform: rowMove, width: ROW_WIDTH }}
            className="absolute inset-y-0 left-0 will-change-transform"
          >
            <div aria-hidden className={`inset-x-0 ${PLOT}`}>
              {STEPS.map((step, index) => (
                <StepPoint key={step.title} index={index} pin={pin} />
              ))}
            </div>
            {STEPS.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} pin={pin} />
            ))}
          </m.div>

          {/* The tip of the line */}
          <div aria-hidden className={`pointer-events-none left-[50vw] w-0 ${PLOT}`}>
            <m.div style={{ y: tipY }} className="absolute inset-0 will-change-transform">
              <span className="absolute -left-3.5 -top-3.5 block h-7 w-7">
                <span className="animate-ripple absolute inset-0 rounded-md border border-orchid" />
                <span className="absolute inset-1 rounded-md border-[3px] border-cloud bg-orchid shadow-[0_8px_18px_-6px_rgba(75,33,93,0.9)]" />
              </span>
            </m.div>
          </div>

          {/* Stays in place while the chart moves: counter + line */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-5 bottom-6 flex items-center gap-5 sm:inset-x-8 lg:inset-x-10 lg:bottom-8"
          >
            <div className="flex font-code text-xs leading-none text-plum">
              <span className="block h-[1em] overflow-hidden">
                <m.span style={{ y: counterY }} className="block">
                  {STEPS.map((step, index) => (
                    <span key={step.title} className="block h-[1em]">
                      {two(index + 1)}
                    </span>
                  ))}
                </m.span>
              </span>
              <span className="text-ink-mute">&nbsp;/ {two(COUNT)}</span>
            </div>
            <div className="relative h-px flex-1 bg-plum/15">
              <m.div style={{ scaleX: lineScale }} className="absolute inset-0 origin-left bg-plum" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ Plain version: a list */

function ProcessList() {
  return (
    <section id="process" className="relative py-20 lg:py-28">
      <Wrap>
        <Head />

        <RevealGroup className="mt-14 border-t border-line lg:mt-20">
          {STEPS.map((step, index) => (
            <RevealItem key={step.title}>
              <div className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 border-b border-line px-2 py-7 sm:px-5 lg:grid-cols-12 lg:gap-x-8 lg:px-8 lg:py-9">
                <span className="font-code text-xs text-orchid lg:col-span-1">{two(index + 1)}</span>
                <h3 className="font-display text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.035em] text-ink lg:col-span-5">
                  {step.title}
                </h3>
                <p className="col-start-2 text-[15px] leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-auto lg:text-base">
                  {step.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Wrap>
    </section>
  );
}

function SEOProcess() {
  // no scene when animations are off or the screen is too low (useMediaQuery.js)
  return usePlainVersion() ? <ProcessList /> : <ProcessScene />;
}

export default SEOProcess;
