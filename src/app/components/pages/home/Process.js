"use client";

import { useRef } from "react";
import { m, useScroll } from "framer-motion";
import { FiCheck, FiSearch, FiPenTool, FiTerminal, FiSend } from "react-icons/fi";
import { EASE, usePauseOffscreen, useScrollRange } from "../../layouts/ui/Motion";
import { SectionHead, Wrap } from "./ui";
import { processSteps } from "./data";

/* ----------------------------------------------- Small animated mock-ups */

// The endless loops below are CSS animations (animate-drift, animate-stretch,
// animate-glow, animate-pen, animate-type-line in globals.css). They stop while the
// section is off screen.

function DiscoverVisual() {
  const notes = [
    { text: "Goals", cls: "left-[6%] top-[12%] -rotate-6 bg-petal" },
    { text: "Users", cls: "right-[10%] top-[6%] rotate-3 bg-lilac" },
    { text: "Scope", cls: "left-[20%] bottom-[14%] rotate-2 bg-lilac" },
    { text: "Roadmap", cls: "right-[6%] bottom-[20%] -rotate-3 bg-petal" },
  ];
  return (
    <div className="relative h-full w-full">
      <span className="absolute inset-0 m-auto grid h-24 w-24 place-items-center rounded-xl bg-plum text-3xl text-white">
        <FiSearch />
        <span className="animate-ripple absolute inset-0 rounded-xl border border-plum" />
      </span>
      {notes.map((note, i) => (
        <span
          key={note.text}
          className={`animate-drift absolute rounded-xl px-5 py-3 font-display text-lg font-medium text-plum shadow-[0_16px_30px_-18px_rgba(75,33,93,0.6)] [--drift-y:-10px] ${note.cls}`}
          style={{ "--drift-time": `${4 + i * 0.7}s`, "--drift-delay": `${i * 0.3}s` }}
        >
          {note.text}
        </span>
      ))}
    </div>
  );
}

function DesignVisual() {
  return (
    <div className="relative mx-auto h-full w-full max-w-[380px]">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-xl border border-plum/15 bg-cloud p-4 shadow-[0_30px_60px_-30px_rgba(75,33,93,0.6)]">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-md bg-lilac" />
          <span className="h-3 w-24 rounded-full bg-petal" />
          <span className="ml-auto h-7 w-16 rounded-md bg-plum" />
        </div>
        <div className="origin-left animate-stretch mt-4 h-24 rounded-xl bg-gradient-to-r from-orchid to-orchid-soft" />
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="animate-glow h-16 rounded-lg bg-petal"
              style={{ "--drift-delay": `${i * 0.35}s` }}
            />
          ))}
        </div>
      </div>
      <span className="animate-pen absolute right-2 top-[18%] grid h-12 w-12 place-items-center rounded-lg bg-plum text-xl text-white">
        <FiPenTool />
      </span>
    </div>
  );
}

function DevelopVisual() {
  const widths = ["72%", "48%", "86%", "60%", "38%"];
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[380px] items-center">
      <div className="w-full rounded-xl bg-ink p-5 shadow-[0_30px_60px_-30px_rgba(42,21,51,0.9)]">
        <div className="flex items-center gap-2 font-code text-[11px] text-white/50">
          <FiTerminal /> terminal
        </div>
        <div className="mt-4 space-y-2.5">
          {widths.map((w, i) => (
            <span
              key={i}
              className={`origin-left animate-type-line block h-2.5 rounded-full ${i % 2 ? "bg-orchid-soft" : "bg-white/25"}`}
              style={{ width: w, "--drift-delay": `${i * 0.25}s` }}
            />
          ))}
        </div>
        <p className="mt-5 font-code text-xs text-lilac">
          $ npm run build <span className="animate-caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-lilac" />
        </p>
      </div>
    </div>
  );
}

function LaunchVisual() {
  return (
    <div className="relative mx-auto h-full w-full max-w-[380px]">
      <svg viewBox="0 0 380 240" className="absolute inset-0 m-auto w-full" fill="none" aria-hidden>
        <m.path
          d="M10 210 C 90 200, 110 130, 170 130 S 260 80, 300 40"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={{ duration: 2, ease: EASE }}
        />
        {[60, 130, 200, 270, 340].map((x) => (
          <line key={x} x1={x} y1="20" x2={x} y2="225" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 6" />
        ))}
      </svg>
      <span
        className="animate-drift absolute right-[12%] top-[6%] grid h-16 w-16 place-items-center rounded-xl bg-white text-2xl text-plum [--drift-x:8px] [--drift-y:-12px] [--drift-time:3s]"
      >
        <FiSend />
      </span>
      <span className="absolute bottom-[8%] left-[4%] flex items-center gap-2 rounded-md bg-white/20 px-4 py-2 font-code text-xs text-white">
        <span className="relative flex h-2 w-2">
          <span className="animate-ripple absolute inset-0 rounded-full bg-lilac" />
          <span className="relative h-2 w-2 rounded-full bg-lilac" />
        </span>
        Live
      </span>
    </div>
  );
}

const VISUALS = {
  discover: DiscoverVisual,
  design: DesignVisual,
  develop: DevelopVisual,
  launch: LaunchVisual,
};

const TONES = [
  { card: "bg-cloud border-line", text: "text-ink", sub: "text-ink-soft", chip: "border-line text-ink-soft", num: "text-lilac", panel: "bg-mist" },
  { card: "bg-petal border-lilac", text: "text-ink", sub: "text-ink-soft", chip: "border-plum/15 text-ink-soft", num: "text-orchid-soft", panel: "bg-cloud/60" },
  { card: "bg-lilac border-orchid-soft", text: "text-ink", sub: "text-ink-soft", chip: "border-plum/20 text-ink", num: "text-orchid", panel: "bg-cloud/45" },
  { card: "bg-plum border-plum", text: "text-white", sub: "text-white/75", chip: "border-white/25 text-white/85", num: "text-orchid-soft", panel: "bg-white/10" },
];

/* --------------------------------------------------------------- One card */

function StepCard({ step, index, total, progress }) {
  // Each card sticks a little lower than the previous one, and shrinks
  // slightly as later cards slide over it — that gives the "deck" effect.
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const scale = useScrollRange(progress, [index / total, 1], [1, targetScale]);
  const tone = TONES[index % TONES.length];
  const Visual = VISUALS[step.key];

  return (
    <div className="sticky" style={{ top: `calc(5.5rem + ${index * 1.4}rem)` }}>
      <m.article
        style={{ scale }}
        className={`grid origin-top grid-cols-1 gap-8 overflow-hidden rounded-xl border p-7 shadow-[0_-20px_50px_-30px_rgba(75,33,93,0.35)] sm:p-10 lg:min-h-[440px] lg:grid-cols-2 lg:p-12 ${tone.card}`}
      >
        <div className="flex flex-col">
          <div className="flex items-center gap-4">
            <span className={`font-display text-6xl font-semibold leading-none tracking-[-0.05em] lg:text-7xl ${tone.num}`}>
              0{index + 1}
            </span>
            <span className={`font-code text-[11px] uppercase tracking-[0.18em] ${tone.sub}`}>
              Step {index + 1} of {total}
            </span>
          </div>

          <h3 className={`mt-8 font-display text-3xl font-medium tracking-[-0.03em] lg:text-[2.6rem] lg:leading-[1.05] ${tone.text}`}>
            {step.title}
          </h3>
          <p className={`mt-4 max-w-md text-base leading-relaxed lg:text-lg ${tone.sub}`}>{step.description}</p>

          <ul className="mt-auto flex flex-wrap gap-2 pt-8">
            {step.points.map((point) => (
              <li key={point} className={`flex items-center gap-2 rounded-md border px-3.5 py-1.5 text-sm ${tone.chip}`}>
                <FiCheck className="shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={`relative hidden min-h-[300px] rounded-xl p-6 lg:block ${tone.panel}`}>
          <Visual />
        </div>
      </m.article>
    </div>
  );
}

/* ---------------------------------------------------------------- Section */

function Process() {
  const sectionRef = useRef(null);
  usePauseOffscreen(sectionRef);

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={sectionRef} id="process" className="relative py-20 lg:py-28">
      <Wrap>
        <SectionHead
          index="03"
          eyebrow="How we work"
          parts={[
            ["From first call to", ""],
            ["launch day", "text-orchid"],
          ]}
          description="A simple four-step process that keeps you in the loop from the first conversation to long after launch."
        />

        <div ref={ref} className="mt-14 space-y-8 lg:mt-20 lg:space-y-10">
          {processSteps.map((step, index) => (
            <StepCard
              key={step.key}
              step={step}
              index={index}
              total={processSteps.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default Process;
