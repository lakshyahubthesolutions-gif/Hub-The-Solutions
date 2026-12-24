"use client";

/* Web Development hero: a browser window in which code turns into a website.

   The hero stays in place while you scroll and two things happen, one
   straight after the other with no pause in between:

     1. the window, which starts small at the bottom of the screen and full
        of code, rises and grows until it fills the screen. While it does, a
        line sweeps across it from right to left: on the left of the line you
        still see the code, on the right the finished website it becomes.
        The headline moves up more slowly and fades.
     2. the next section slides up over the hero, faster than the hero itself
        moves (two speeds), until it covers the whole screen.

   Sizes are set on the sticky box below:
     --hero-top   where the window starts (the headline gets the part above)
     --win-top    where the window's top edge ends up
     --s0         how small the window is at the start (1 = full size)

   Short screens: the intro text is left out first, then the label, and the
   window starts a little lower, so the headline and buttons always fit
   between the navbar and the window.

   The plain version (animations turned off in the system, or a phone held
   sideways) skips step 1: the window stays where it starts, half code and
   half website. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { LuCodeXml, LuLock } from "react-icons/lu";
import PillButton from "../../../layouts/ui/PillButton";
import { Magnetic, SplitWords, usePauseOffscreen } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { site } from "../../../layouts/site";
import { Eyebrow } from "../../home/ui";
import { hero } from "./data";

// How far the hero itself moves while the next section covers it.
const SLOW_TRAVEL = "-30vh";

// The sweeping line. It starts with this much of the window showing code (%)
// and has crossed the whole window after this part of step 1.
const CODE_AT_START = 90;
const SWEEP_ENDS = 0.88;

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
const demo = hero.demoSite;

/* ------------------------------------------------------------------ Code */

// The code shown in the window, as [text, colour] pieces per line.
// k = keyword, t = tag, a = attribute, s = text in quotes, p = punctuation
const CODE = [
  [["export default function ", "k"], ["Home", "t"], ["() {", "p"]],
  [["  return ", "k"], ["(", "p"]],
  [["    <", "p"], ["main", "t"], [">", "p"]],
  [["      <", "p"], ["Navbar", "t"], [" brand", "a"], ["=", "p"], [`"${demo.brand}"`, "s"], [" />", "p"]],
  [["      <", "p"], ["Hero", "t"]],
  [["        title", "a"], ["=", "p"], [`"${demo.title}"`, "s"]],
  [["        button", "a"], ["=", "p"], [`"${demo.button}"`, "s"]],
  [["      />", "p"]],
  [["      <", "p"], ["Stats", "t"], [" visitors", "a"], ["=", "p"], [`"${demo.stat}"`, "s"], [" />", "p"]],
  [["      <", "p"], ["Features", "t"], [" columns", "a"], ["={", "p"], ["3", "s"], ["} />", "p"]],
  [["      <", "p"], ["Footer", "t"], [" />", "p"]],
  [["    </", "p"], ["main", "t"], [">", "p"]],
  [["  );", "p"]],
  [["}", "p"]],
];
const CODE_COLOURS = {
  k: "text-orchid-soft",
  t: "text-lilac",
  a: "text-white/70",
  s: "text-white",
  p: "text-white/45",
};

function CodeView() {
  return (
    <div className="flex h-full flex-col bg-plum font-code text-[clamp(10px,1.45vw,19px)] leading-[1.95] text-white">
      <div className="flex items-center gap-[0.6em] border-b border-white/10 px-[4%] py-[0.7em] text-[0.82em] text-white/60">
        <LuCodeXml className="text-lilac" />
        page.js
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-[4%] pt-[1em]">
        {CODE.map((line, number) => (
          <div key={number} className="flex whitespace-pre">
            <span className="w-[2.6em] shrink-0 text-white/30">{number + 1}</span>
            <span>
              {line.map(([text, colour], piece) => (
                <span key={piece} className={CODE_COLOURS[colour]}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Website */

// The little website the code turns into. Its text comes from hero.demoSite.
function SiteView() {
  return (
    <div className="flex h-full flex-col bg-cloud px-[5%] pt-[3%] text-ink">
      {/* its navbar */}
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-[0.45em] font-display text-[clamp(0.95rem,1.5vw,1.4rem)] font-semibold tracking-[-0.02em]">
          <span className="h-[1.05em] w-[1.05em] rounded-sm bg-gradient-to-br from-orchid-soft to-plum" />
          {demo.brand}
        </span>
        <span className="hidden items-center gap-[2.4vw] text-[clamp(0.7rem,1vw,0.95rem)] text-ink-soft md:flex">
          {demo.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </span>
        <span className="rounded-md bg-plum px-[1.2em] py-[0.6em] text-[clamp(0.65rem,0.95vw,0.9rem)] font-medium leading-none text-white">
          {demo.button}
        </span>
      </div>

      <div className="mt-[6%] grid grid-cols-1 gap-[5%] md:mt-[4.5%] md:grid-cols-[1.05fr_1fr]">
        {/* its headline, buttons and three cards */}
        <div>
          <span className="inline-flex items-center gap-[0.6em] rounded-md border border-line bg-mist px-[0.9em] py-[0.45em] text-[clamp(0.6rem,0.9vw,0.85rem)] leading-none text-ink-soft">
            <span className="h-[0.55em] w-[0.55em] rounded-full bg-orchid" />
            {demo.note}
          </span>
          <p className="mt-[0.45em] max-w-[9em] font-display text-[clamp(1.55rem,4.3vw,4.3rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            {demo.title}
          </p>
          <div className="mt-[4%] space-y-[0.55em] text-[clamp(0.7rem,1vw,1rem)]">
            <span className="block h-[0.6em] w-[88%] rounded-full bg-petal" />
            <span className="block h-[0.6em] w-[60%] rounded-full bg-petal" />
          </div>
          <div className="mt-[5%] flex items-center gap-[0.7em] text-[clamp(0.7rem,1vw,0.98rem)] font-medium leading-none">
            <span className="rounded-md bg-plum px-[1.5em] py-[0.95em] text-white">{demo.button}</span>
            <span className="rounded-md border border-plum/25 px-[1.5em] py-[0.95em] text-plum">{demo.second}</span>
          </div>
          <div className="mt-[9%] hidden grid-cols-3 gap-[3.5%] md:grid">
            {demo.cards.map((card) => (
              <div key={card} className="rounded-[0.6vw] border border-line bg-mist p-[9%]">
                <span className="block h-[1.9vw] w-[1.9vw] rounded-[0.35vw] bg-gradient-to-br from-lilac to-orchid-soft" />
                <span className="mt-[0.9em] block font-display text-[clamp(0.7rem,1.05vw,1.05rem)] font-medium">
                  {card}
                </span>
                <span className="mt-[0.7em] block h-[0.35vw] w-[80%] rounded-full bg-petal" />
                <span className="mt-[0.45vw] block h-[0.35vw] w-[55%] rounded-full bg-petal" />
              </div>
            ))}
          </div>
        </div>

        {/* its picture: a chart with a small result card */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br from-orchid-soft via-orchid to-plum md:aspect-[4/3.5]">
          <span className="absolute -right-[12%] -top-[18%] h-[60%] w-[60%] rounded-full bg-white/10" />
          <div className="absolute inset-x-[9%] bottom-0 flex h-[46%] items-end gap-[4%]">
            {[38, 52, 46, 68, 80, 100].map((height, bar) => (
              <span
                key={bar}
                className="flex-1 rounded-t-sm bg-white/30 last:bg-white/80"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="absolute left-[8%] top-[10%] rounded-lg bg-white/95 px-[1.1em] py-[0.8em] text-[clamp(0.7rem,1vw,1rem)] shadow-[0_18px_40px_-20px_rgba(42,21,51,0.6)]">
            <span className="block font-display text-[1.9em] font-semibold leading-none tracking-[-0.03em] text-plum">
              {demo.stat}
            </span>
            <span className="mt-[0.35em] block leading-none text-ink-mute">{demo.statLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Hero */

function WebHero() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const coverRef = useRef(null);
  const plain = usePlainVersion();

  // 1. the window opens   2. the next section covers the hero
  const { scrollYProgress: intro } = useScroll({ target: introRef, offset: ["start start", "end end"] });
  const { scrollYProgress: cover } = useScroll({ target: coverRef, offset: ["start end", "end end"] });

  /* Every value below is worked out from the scroll position. In the plain
     version they simply stay at their resting value. */

  /* 1. Headline: moves slower than the page and fades */
  const textY = useTransform(intro, (v) => (plain ? "0vh" : `${-14 * clamp01(v / 0.8)}vh`));
  const textOpacity = useTransform(intro, (v) => (plain ? 1 : 1 - clamp01((v - 0.04) / 0.46)));

  /* 1. Window: rises and grows from the first pixel of scrolling to the last
        one of this step, so there is never a moment where nothing moves. */
  const open = useTransform(intro, (v) => (plain ? 0 : v));
  const windowMove = useMotionTemplate`translateY(calc((1 - ${open}) * (var(--hero-top) - var(--win-top)))) scale(calc(var(--s0) + (1 - var(--s0)) * ${open}))`;

  /* 1. The sweeping line: `line` is its place, in % from the left edge */
  const line = useTransform(intro, (v) => (plain ? 50 : CODE_AT_START * (1 - clamp01(v / SWEEP_ENDS))));
  const hidden = useTransform(line, (v) => 100 - v);
  const codeClip = useMotionTemplate`inset(0 ${hidden}% 0 0)`;
  const lineX = useTransform(line, (v) => `${v}%`);
  const lineOpacity = useTransform(line, (v) => clamp01(v / 5));

  /* 2. Two speeds while the next section covers the hero */
  const slowY = useTransform(cover, [0, 1], ["0vh", SLOW_TRAVEL]);
  const shade = useTransform(cover, [0, 1], [0, 0.45]);

  // The drifting glows stop once the hero has scrolled away.
  usePauseOffscreen(sectionRef);

  return (
    <section ref={sectionRef} id="top" className={`relative ${plain ? "h-[200svh]" : "h-[300svh]"}`}>
      {/* Invisible rulers the scroll animations are measured against: step 1
          is one screen of scrolling, step 2 the last one. They meet exactly:
          where the first ends, the second begins. */}
      <div ref={introRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[200svh]" />
      <div ref={coverRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]" />

      <div className="sticky top-0 h-[100svh] overflow-hidden bg-mist [--hero-top:62svh] [--s0:0.86] [--side:1.25rem] [--win-top:5rem] sm:[--side:2rem] lg:[--hero-top:60svh] lg:[--s0:0.66] lg:[--side:2.5rem] lg:[--win-top:5.5rem] lg:[@media(max-height:660px)]:[--hero-top:64svh] max-lg:[@media(max-height:520px)]:[--hero-top:70svh]">
        <m.div style={{ y: slowY }} className="absolute inset-0">
          {/* Decoration: gradient blobs (no blur filter) drifting as CSS animations */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="blob animate-drift absolute -left-[18rem] -top-[14rem] h-[46rem] w-[46rem] [--blob:rgba(217,191,225,0.7)] [--drift-x:50px] [--drift-y:40px] [--drift-time:17s]"
            />
            <div
              className="blob animate-drift absolute -right-[20rem] top-[4rem] h-[46rem] w-[46rem] [--blob:rgba(185,138,198,0.35)] [--drift-x:-60px] [--drift-y:-30px] [--drift-time:20s]"
            />
          </div>

          {/* ---------------------------------------------------- Headline
              It comes in with CSS animations (animate-word-in / animate-rise-in),
              so it starts at the first paint. */}
          <m.div
            style={{ y: textY, opacity: textOpacity }}
            className="absolute inset-x-0 top-0 flex h-[var(--hero-top)] flex-col items-center justify-end px-5 pb-8 pt-24 text-center sm:px-8 lg:pb-10"
          >
            <div className="animate-rise-in max-lg:[@media(max-height:600px)]:hidden">
              <Eyebrow>{hero.label}</Eyebrow>
            </div>
            <SplitWords
              as="h1"
              css
              delay={0.05}
              stagger={0.07}
              parts={hero.headline}
              className="mt-4 max-w-[9.6em] font-display text-[clamp(1.9rem,min(8.2vw,5.6svh),3.2rem)] font-medium leading-[1] tracking-[-0.045em] text-ink max-lg:[@media(max-height:520px)]:max-w-none lg:mt-5 lg:max-w-[14em] lg:text-[clamp(2.6rem,min(6vw,9.5svh),5.6rem)]"
            />
            <p
              className="animate-rise-in mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg max-lg:[@media(max-height:720px)]:hidden lg:[@media(max-height:660px)]:hidden [--in-delay:0.15s]"
            >
              {hero.lead}
            </p>
            <div
              className="animate-rise-in mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 [--in-delay:0.3s]"
            >
              {/* a little smaller on phones, so both fit side by side */}
              <Magnetic>
                <PillButton href={site.contactPage} className="max-sm:!pl-4 max-sm:!text-sm">
                  {hero.primary}
                </PillButton>
              </Magnetic>
              {/* the second button is left out on the very narrowest phones (under 360px) */}
              <Magnetic strength={0.2} className="max-[359px]:hidden">
                <PillButton href="#intro" variant="ghost" className="max-sm:!pl-4 max-sm:!text-sm">
                  <span className="sm:hidden">{hero.secondaryShort}</span>
                  <span className="max-sm:hidden">{hero.secondary}</span>
                </PillButton>
              </Magnetic>
            </div>
          </m.div>

          {/* ---------------------------------------------- Browser window
              This box is the window at its full size. The window inside is
              only moved and scaled, so nothing in it is laid out again
              while you scroll. */}
          <div
            aria-hidden
            className="animate-panel-in pointer-events-none absolute inset-x-[var(--side)] top-[var(--win-top)] h-[calc(100svh_-_var(--win-top)_+_2rem)] select-none"
          >
            <m.div
              style={{ transform: windowMove }}
              className="flex h-full origin-top flex-col overflow-hidden rounded-t-xl border border-line bg-cloud shadow-[0_-24px_70px_-30px_rgba(75,33,93,0.5)] will-change-transform"
            >
              {/* the window's bar: three dots and the address */}
              <div className="flex h-11 shrink-0 items-center gap-3 border-b border-line bg-cloud px-4 lg:h-12 lg:px-5">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-lilac" />
                  <span className="h-2.5 w-2.5 rounded-full bg-orchid-soft" />
                  <span className="h-2.5 w-2.5 rounded-full bg-orchid" />
                </span>
                <span className="mx-auto flex h-7 w-full max-w-md items-center justify-center gap-2 rounded-md bg-mist font-code text-[11px] text-ink-mute lg:text-xs">
                  <LuLock className="text-orchid" />
                  {hero.address}
                </span>
                <span className="w-[2.6rem]" />
              </div>

              <div className="relative min-h-0 flex-1 overflow-hidden">
                {/* the website (underneath) */}
                <div className="absolute inset-0">
                  <SiteView />
                </div>
                {/* the code (on top), cut off at the line */}
                <m.div style={{ clipPath: codeClip }} className="absolute inset-0">
                  <CodeView />
                </m.div>
                {/* the line itself, with its handle */}
                <m.div style={{ x: lineX, opacity: lineOpacity }} className="absolute inset-0">
                  <span className="absolute inset-y-0 left-0 w-px bg-white shadow-[0_0_0_1px_rgba(139,71,155,0.35)]" />
                  <span className="absolute left-0 top-[38%] grid h-10 w-10 -translate-x-1/2 place-items-center rounded-lg bg-white text-lg text-plum shadow-[0_10px_30px_-10px_rgba(42,21,51,0.7)] lg:h-12 lg:w-12 lg:text-xl">
                    <LuCodeXml />
                  </span>
                </m.div>
              </div>
            </m.div>
          </div>
        </m.div>

        {/* The hero darkens a little while it is being covered */}
        <m.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />
      </div>
    </section>
  );
}

export default WebHero;
