// Small building blocks shared by the home sections.

import { Reveal, SplitWords } from "../../layouts/ui/Motion";

// Page-width wrapper
export function Wrap({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

// Label above a heading:   01 ───── WHO WE ARE
// (no number → a small diamond marker takes its place)
export function Eyebrow({ index, children, tone = "light", className = "" }) {
  const dark = tone === "dark";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {index ? (
        <span
          className={`font-display text-lg font-semibold leading-none tabular-nums ${
            dark ? "text-lilac" : "text-orchid"
          }`}
        >
          {index}
        </span>
      ) : (
        <span className={`h-2 w-2 rotate-45 ${dark ? "bg-lilac" : "bg-orchid"}`} />
      )}
      <span
        aria-hidden
        className={`h-px w-12 bg-gradient-to-r ${
          dark ? "from-lilac to-white/10" : "from-orchid to-plum/15"
        }`}
      />
      <span
        className={`font-code text-xs font-semibold uppercase tracking-[0.24em] ${
          dark ? "text-white" : "text-plum"
        }`}
      >
        {children}
      </span>
    </span>
  );
}

export const headingClass =
  "font-display text-[clamp(2.1rem,4.6vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink";

// Eyebrow + big animated heading on the left, description on the right.
export function SectionHead({ index, eyebrow, parts, description, children, className = "" }) {
  return (
    <div className={`grid grid-cols-1 items-end gap-8 lg:grid-cols-12 ${className}`}>
      <div className="lg:col-span-7">
        <Reveal>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitWords as="h2" parts={parts} className={`mt-6 ${headingClass}`} />
      </div>
      {(description || children) && (
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          {description ? (
            <p className="text-lg leading-relaxed text-ink-soft">{description}</p>
          ) : null}
          {children}
        </Reveal>
      )}
    </div>
  );
}
