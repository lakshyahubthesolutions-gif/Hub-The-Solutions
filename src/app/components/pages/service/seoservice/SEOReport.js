"use client";

/* Reporting: what is in the report you get every month.

   Scroll effect: the report builds itself while it comes up the screen.

     card    starts leaning back and turned a little, and comes to face you
     bars    grow one after another, from the first month to the last
     ring    the site health score fills up, its number counts along
     figures count up from 0
     list    the five things in the report are ticked off one by one, and
             the line beside them fills up

   Everything follows the scroll: scroll back up and it runs backwards.

   The plain version (animations turned off in the system) shows the
   finished report. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useSpring, useTransform } from "framer-motion";
import { FiCheck, FiTrendingUp } from "react-icons/fi";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../../home/ui";
import { report } from "./data";

const CARD = report.card;
const ITEMS = report.items;
const SPRING = { stiffness: 120, damping: 26, mass: 0.5 };
// Size of the health ring's circle (r = 42 in a 100 x 100 drawing)
const RING = 2 * Math.PI * 42;

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

/* --------------------------------------------------------- The report card */

// A number that counts up while the report builds.
function Figure({ item, index, build }) {
  const text = useTransform(build, (v) =>
    Math.round(item.value * clamp01((v - 0.15 - index * 0.08) / 0.6)).toLocaleString("en-US")
  );

  return (
    <div className="rounded-xl bg-white/[0.08] p-3 sm:p-4">
      <m.p className="font-display text-xl font-medium leading-none tracking-[-0.03em] tabular-nums sm:text-[1.75rem]">
        {text}
      </m.p>
      <p className="mt-2 text-[11px] leading-snug text-white/65 sm:text-xs">{item.label}</p>
    </div>
  );
}

// One month in the chart. The bars grow one after another.
function Bar({ height, index, count, build }) {
  const last = index === count - 1;
  const scaleY = useTransform(build, (v) => clamp01((v - 0.1 - index * 0.055) / 0.36));

  return (
    <div className="flex h-full flex-1 items-end">
      <m.span
        style={{ scaleY, height: `${height}%` }}
        className={`block w-full origin-bottom rounded-t-md ${last ? "bg-white" : "bg-white/30"}`}
      />
    </div>
  );
}

function ReportCard({ build }) {
  // The health ring fills up and its number counts along.
  const filled = useTransform(build, (v) => clamp01((v - 0.25) / 0.7));
  const ringOffset = useTransform(filled, (v) => RING * (1 - (CARD.health.value / 100) * v));
  const healthText = useTransform(filled, (v) => `${Math.round(CARD.health.value * v)}`);

  return (
    <div className="relative rounded-xl bg-plum p-5 text-white shadow-[0_50px_90px_-45px_rgba(42,21,51,0.85)] sm:p-7">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
        <div className="blob absolute -right-[14rem] -top-[16rem] h-[36rem] w-[36rem] [--blob:rgba(139,71,155,0.6)]" />
      </div>

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-lg font-medium tracking-[-0.02em] sm:text-xl">{CARD.title}</p>
          <span className="rounded-md border border-white/25 px-3 py-1 font-code text-[10px] uppercase tracking-[0.18em] text-white/75">
            {CARD.note}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
          {CARD.figures.map((item, index) => (
            <Figure key={item.label} item={item} index={index} build={build} />
          ))}
        </div>

        <div className="mt-2 grid grid-cols-1 gap-2 sm:mt-3 sm:grid-cols-[1fr_11rem] sm:gap-3">
          {/* Chart */}
          <div className="rounded-xl bg-white/[0.08] p-4 sm:p-5">
            <p className="flex items-center gap-2 text-xs text-white/65">
              <FiTrendingUp className="text-lilac" />
              {CARD.chart}
            </p>
            <div className="mt-4 flex h-28 items-end gap-1.5 border-b border-white/20 sm:h-40 sm:gap-2.5">
              {CARD.bars.map((height, index) => (
                <Bar key={index} height={height} index={index} count={CARD.bars.length} build={build} />
              ))}
            </div>
          </div>

          {/* Site health */}
          <div className="flex items-center gap-4 rounded-xl bg-white/[0.08] p-4 sm:flex-col sm:justify-center sm:gap-3 sm:p-5">
            <div className="relative h-20 w-20 shrink-0 sm:h-28 sm:w-28">
              <svg viewBox="0 0 100 100" fill="none" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="42" strokeWidth="9" className="stroke-white/15" />
                <m.circle
                  cx="50"
                  cy="50"
                  r="42"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                  style={{ strokeDashoffset: ringOffset }}
                  className="stroke-lilac"
                />
              </svg>
              <m.span className="absolute inset-0 grid place-items-center font-display text-2xl font-medium tabular-nums sm:text-3xl">
                {healthText}
              </m.span>
            </div>
            <p className="text-xs text-white/65">{CARD.health.label}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- The list */

function ListItem({ item, index, progress }) {
  const at = (index + 0.5) / ITEMS.length;
  const last = index === ITEMS.length - 1;
  // 0 -> 1 as the line reaches this item
  const on = useTransform(progress, (v) => clamp01((v - (at - 0.14)) / 0.14));
  const textOpacity = useTransform(on, (v) => 0.35 + 0.65 * v);
  const textX = useTransform(on, (v) => (1 - v) * 14);
  // the piece of line down to the next item
  const fill = useTransform(progress, (v) => clamp01((v - at) / (1 / ITEMS.length)));

  return (
    <li className="relative flex items-start gap-5 pb-8 last:pb-0">
      {!last && (
        <span aria-hidden className="absolute bottom-0 left-5 top-10 w-[2px] -translate-x-1/2 rounded-full bg-line">
          <m.span style={{ scaleY: fill }} className="block h-full w-full origin-top rounded-full bg-plum" />
        </span>
      )}
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-cloud text-plum/30">
        <FiCheck />
        <m.span
          style={{ opacity: on, scale: on }}
          className="absolute inset-0 grid place-items-center rounded-lg bg-plum text-white"
        >
          <FiCheck />
        </m.span>
      </span>
      <m.div style={{ opacity: textOpacity, x: textX }} className="pt-1">
        <h3 className="font-display text-xl font-medium leading-tight tracking-[-0.02em] text-ink">{item.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
      </m.div>
    </li>
  );
}

/* ---------------------------------------------------------------- Section */

function SEOReport() {
  const cardRef = useRef(null);
  const listRef = useRef(null);
  const plain = usePlainVersion();

  // 0 -> 1 while the card comes up from the bottom edge to the middle of the screen
  const { scrollYProgress: cardScroll } = useScroll({ target: cardRef, offset: ["start end", "center 0.52"] });
  // 0 -> 1 while the list travels through the middle part of the screen
  const { scrollYProgress: listScroll } = useScroll({ target: listRef, offset: ["start 0.8", "end 0.68"] });
  // soft springs, so everything glides instead of following the wheel rigidly
  const cardSpring = useSpring(cardScroll, SPRING);
  const listSpring = useSpring(listScroll, SPRING);
  const build = useTransform(cardSpring, (v) => (plain ? 1 : v));
  const ticked = useTransform(listSpring, (v) => (plain ? 1 : v));

  // The card: from leaning back to facing the screen
  const lean = useTransform(build, (v) => 26 * (1 - clamp01(v / 0.85)));
  const turn = useTransform(build, (v) => -5 * (1 - clamp01(v / 0.85)));
  const size = useTransform(build, (v) => 0.88 + 0.12 * clamp01(v / 0.85));
  const cardMove = useMotionTemplate`perspective(1400px) rotateX(${lean}deg) rotateZ(${turn}deg) scale(${size})`;

  return (
    <section id="report" className="relative py-20 lg:py-28">
      <Wrap>
        <SectionHead index="05" eyebrow={report.label} parts={report.heading} description={report.description} />

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* The outer box keeps its place in the layout (it is what gets
              measured); only the card inside it moves. */}
          <div ref={cardRef} aria-hidden className="lg:col-span-7">
            <m.div style={{ transform: cardMove }} className="origin-bottom will-change-transform">
              <ReportCard build={build} />
            </m.div>
          </div>

          <ul ref={listRef} className="lg:col-span-5">
            {ITEMS.map((item, index) => (
              <ListItem key={item.title} item={item} index={index} progress={ticked} />
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

export default SEOReport;
