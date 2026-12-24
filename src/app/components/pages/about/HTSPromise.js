"use client";

import { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { SectionHead, Wrap } from "../home/ui";
import { promise, promises } from "./data";

/* "HTS promise": three promises on a line that draws itself while you scroll.
   Desktop: a horizontal line, the text alternates below / above it.
   Phones:  a vertical line down the left side.

   Everything follows one number, `progress` (0 -> 1 while the block scrolls
   through the screen). A promise sits at `at` on that scale: the line reaches
   it there, its circle fills in and its text comes forward. Scrolling back up
   plays it in reverse. */
const position = (index) => (index + 0.5) / promises.length;

// Round icon. `on` goes 0 -> 1 when the line reaches it.
function Circle({ icon: Icon, on, small = false }) {
  const scale = useTransform(on, [0, 1], [0.84, 1]);
  const size = small ? 26 : 36;

  return (
    <m.div
      style={{ scale }}
      className={`relative shrink-0 rounded-xl border border-line bg-cloud shadow-[0_24px_50px_-24px_rgba(75,33,93,0.55)] ${
        small ? "h-20 w-20" : "h-[124px] w-[124px]"
      }`}
    >
      <span className="absolute inset-0 grid place-items-center text-plum">
        <Icon size={size} />
      </span>
      {/* the filled version fades in on top */}
      <m.span
        style={{ opacity: on }}
        className="absolute inset-0 grid place-items-center rounded-xl bg-plum text-white"
      >
        <Icon size={size} />
      </m.span>
      <span aria-hidden className="absolute -inset-2 rounded-[20px] border border-dashed border-orchid-soft/70" />
    </m.div>
  );
}

function PromiseText({ item, index, className = "" }) {
  return (
    <div className={className}>
      <span className="font-code text-[11px] uppercase tracking-[0.18em] text-orchid">0{index + 1}</span>
      <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink">{item.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{item.description}</p>
    </div>
  );
}

// Desktop: one column. The text is above the icon box for every second promise.
function PromiseColumn({ item, index, progress }) {
  const at = position(index);
  const above = index % 2 === 1;
  const on = useTransform(progress, [Math.max(0, at - 0.2), at], [0, 1]);
  const textOpacity = useTransform(on, [0, 1], [0.2, 1]);
  const textY = useTransform(on, [0, 1], [above ? -18 : 18, 0]);

  const text = (
    <m.div style={{ opacity: textOpacity, y: textY }}>
      <PromiseText item={item} index={index} className="mx-auto max-w-[300px] text-center" />
    </m.div>
  );

  // Both halves have the same fixed height, so every icon box sits on the line.
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-[210px] flex-col justify-end pb-10">{above ? text : null}</div>
      <Circle icon={item.icon} on={on} />
      <div className="flex h-[210px] flex-col justify-start pt-10">{above ? null : text}</div>
    </div>
  );
}

// Phones: one row, with the piece of line that leads to the next promise.
function PromiseRow({ item, index, progress }) {
  const at = position(index);
  const last = index === promises.length - 1;
  const on = useTransform(progress, [Math.max(0, at - 0.2), at], [0, 1]);
  const textOpacity = useTransform(on, [0, 1], [0.3, 1]);
  const fill = useTransform(progress, [at, last ? 1 : position(index + 1)], [0, 1]);

  return (
    <div className="relative flex items-start gap-6 pb-12 last:pb-0">
      {!last && (
        <span aria-hidden className="absolute bottom-0 left-10 top-20 w-[3px] -translate-x-1/2 rounded-full bg-line">
          <m.span
            style={{ scaleY: fill }}
            className="block h-full w-full origin-top rounded-full bg-gradient-to-b from-plum to-orchid"
          />
        </span>
      )}
      <Circle icon={item.icon} on={on} small />
      <m.div style={{ opacity: textOpacity }} className="pt-2">
        <PromiseText item={item} index={index} />
      </m.div>
    </div>
  );
}

function HTSPromise() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  // a soft spring, so the line glides instead of following the wheel rigidly
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });
  // The desktop line runs from the first icon box to the last one.
  const lineFill = useTransform(progress, [position(0), position(promises.length - 1)], [0, 1]);

  return (
    <section className="relative py-20 lg:pb-16 lg:pt-28">
      <Wrap>
        <SectionHead
          index="04"
          eyebrow="HTS promise"
          parts={promise.heading}
          description={promise.description}
        />

        <div ref={ref} className="mt-14 lg:mt-10">
          {/* Desktop */}
          <div className="relative hidden lg:block">
            <div
              aria-hidden
              className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-line"
              style={{ left: `${position(0) * 100}%`, right: `${position(0) * 100}%` }}
            >
              <m.div
                style={{ scaleX: lineFill }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-plum via-orchid to-orchid-soft"
              />
            </div>
            <div className="relative grid grid-cols-3">
              {promises.map((item, index) => (
                <PromiseColumn key={item.title} item={item} index={index} progress={progress} />
              ))}
            </div>
          </div>

          {/* Phones and tablets */}
          <div className="lg:hidden">
            {promises.map((item, index) => (
              <PromiseRow key={item.title} item={item} index={index} progress={progress} />
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default HTSPromise;
