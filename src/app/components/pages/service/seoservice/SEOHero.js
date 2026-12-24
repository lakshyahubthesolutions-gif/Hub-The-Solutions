"use client";

/* SEO hero: the headline over a page of search results.

   The hero stays in place while you scroll and two things happen, one
   straight after the other with no pause in between:

     1. the results page, which starts as a strip along the bottom of the
        screen, rises until it fills the screen. On the way the search is
        typed into the search bar, letter by letter, and "your website"
        climbs the list from position 5 to position 1: every result it
        passes moves down one place. The big number counts along.
        The headline moves up more slowly and fades.
     2. the next section slides up over the hero, faster than the hero itself
        moves (two speeds), until it covers the whole screen.

   Sizes are set on the sticky box below:
     --hero-top   where the results page starts (the headline gets the part above)
     --row        height of one search result, --gap the space between two
     --settle     how far the content sinks while the page rises, so that it
                  ends up in the middle of the screen
     --small      how much smaller the content is while the page is still a
                  strip (0.08 = 8%). That keeps it clear of the strip's
                  rounded edges; it grows to full size as the page rises.

   Short screens: the intro text is left out first, then the label, and the
   results page starts a little lower, so the headline and buttons always fit
   between the navbar and the results.

   The plain version (animations turned off in the system, or a phone held
   sideways) skips step 1: the results page stays where it starts, with the
   search typed in and "your website" already in first place. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { FiArrowUp, FiSearch } from "react-icons/fi";
import PillButton from "../../../layouts/ui/PillButton";
import { Magnetic, SplitWords, usePauseOffscreen } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { site } from "../../../layouts/site";
import { Eyebrow, Wrap } from "../../home/ui";
import { hero } from "./data";

// How far the hero itself moves while the next section covers it.
const SLOW_TRAVEL = "-30vh";

// The parts of step 1 (0..1) in which the search is typed and the climb happens.
// The climb starts once the bottom of the list has come into view.
const TYPING = [0, 0.3];
const CLIMB = [0.26, 0.97];

const QUERY = hero.query;
// The results above "your website" at the start. The two numbers are the
// widths of the grey bars that stand in for their title and address.
const OTHERS = [
  ["46%", "70%"],
  ["36%", "58%"],
  ["54%", "76%"],
  ["40%", "62%"],
];
const PLACES = OTHERS.length + 1;

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
// 0 -> 1 while `value` runs through the part [from, to]
const part = (value, [from, to]) => clamp01((value - from) / (to - from));

const SIZES =
  "[--gap:0.5rem] [--head:6rem] [--hero-radius:12px] [--hero-side:1.25rem] [--hero-top:62svh] [--pad:1.5rem] [--row:clamp(3rem,7.4svh,4.5rem)] [--search:3rem] [--small:0.08] sm:[--hero-side:2rem] lg:[--small:0.06] lg:[--head:0rem] lg:[--hero-side:2.5rem] lg:[--hero-top:60svh] lg:[--pad:2.5rem] lg:[--row:clamp(3.25rem,8svh,4.75rem)] lg:[--search:3.5rem] lg:[@media(max-height:660px)]:[--hero-top:64svh] max-lg:[@media(max-height:520px)]:[--hero-top:74svh]";

const SETTLE = {
  // how tall the search bar and the list are together...
  "--content": "calc(var(--head) + var(--search) + 1rem + var(--row) * 5 + var(--gap) * 4)",
  // ...and how far they have to sink to end up in the middle of the screen
  "--settle": "max(0px, calc((100svh - var(--content)) / 2 - var(--pad)))",
};

// Another website in the list. It moves down one place while "your website"
// passes it: the lowest one first.
function OtherResult({ index, bars, climbed }) {
  const down = useTransform(climbed, (c) => clamp01(c - (OTHERS.length - 1 - index)));
  const move = useMotionTemplate`translateY(calc(${down} * (var(--row) + var(--gap))))`;

  return (
    <m.div
      style={{ transform: move }}
      className="flex h-[var(--row)] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 will-change-transform lg:gap-4 lg:px-5"
    >
      <span className="h-8 w-8 shrink-0 rounded-md bg-white/15 lg:h-10 lg:w-10" />
      <span className="min-w-0 flex-1">
        <span className="block h-2.5 rounded-full bg-white/30" style={{ width: bars[0] }} />
        <span className="mt-2 block h-2 rounded-full bg-white/15" style={{ width: bars[1] }} />
      </span>
    </m.div>
  );
}

function SEOHero() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const coverRef = useRef(null);
  const plain = usePlainVersion();

  // 1. the results page rises   2. the next section covers the hero
  const { scrollYProgress: intro } = useScroll({ target: introRef, offset: ["start start", "end end"] });
  const { scrollYProgress: cover } = useScroll({ target: coverRef, offset: ["start end", "end end"] });

  /* Every value below is worked out from the scroll position. In the plain
     version they simply stay at their resting value. */

  /* 1. Headline: moves slower than the page and fades */
  const textY = useTransform(intro, (v) => (plain ? "0vh" : `${-14 * clamp01(v / 0.8)}vh`));
  const textOpacity = useTransform(intro, (v) => (plain ? 1 : 1 - clamp01((v - 0.03) / 0.37)));

  /* 1. Results page: `closed` goes 1 -> 0 while it rises. It rises evenly
        over the whole of step 1 and fills the screen exactly when step 2
        starts, so there is never a moment where nothing moves. */
  const closed = useTransform(intro, (v) => (plain ? 1 : 1 - v));
  const opened = useTransform(closed, (v) => 1 - v);
  const pageMove = useMotionTemplate`translateY(calc(${closed} * var(--hero-top)))`;
  const clipPath = useMotionTemplate`inset(0px calc(${closed} * var(--hero-side)) 0px calc(${closed} * var(--hero-side)) round calc(${closed} * var(--hero-radius)) calc(${closed} * var(--hero-radius)) 0px 0px)`;
  const contentMove = useMotionTemplate`translateY(calc(${opened} * var(--settle))) scale(calc(1 - ${closed} * var(--small)))`;

  /* 1. The search is typed in. The text is always there; a window over it
        opens one letter at a time (every letter of this font is 1ch wide). */
  const typed = useTransform(intro, (v) =>
    plain ? QUERY.length : Math.round(part(v, TYPING) * QUERY.length)
  );
  const typedClip = useTransform(typed, (n) => `inset(0 ${QUERY.length - n}ch 0 0)`);
  const caretMove = useTransform(typed, (n) => `translateX(${n}ch)`);

  /* 1. The climb: how many places "your website" has gone up (0 .. 4) */
  const climbed = useTransform(intro, (v) => (plain ? OTHERS.length : part(v, CLIMB) * OTHERS.length));
  const up = useTransform(climbed, (c) => -c);
  const youMove = useMotionTemplate`translateY(calc(${up} * (var(--row) + var(--gap))))`;
  // The big number turns over in the middle of each overtake, and quickly,
  // so it is never left standing half-turned between two digits.
  const counterY = useTransform(climbed, (c) => {
    const passed = Math.floor(c);
    return `${-(passed + clamp01((c - passed - 0.3) / 0.4))}em`;
  });
  const topOpacity = useTransform(climbed, (c) => clamp01((c - (OTHERS.length - 0.6)) / 0.6));

  /* 2. Two speeds while the next section covers the hero */
  const slowY = useTransform(cover, [0, 1], ["0vh", SLOW_TRAVEL]);
  const shade = useTransform(cover, [0, 1], [0, 0.45]);

  // The drifting glows and the blinking caret stop once the hero has scrolled away.
  usePauseOffscreen(sectionRef);

  return (
    <section ref={sectionRef} id="top" className={`relative ${plain ? "h-[200svh]" : "h-[350svh]"}`}>
      {/* Invisible rulers the scroll animations are measured against: step 1
          is one and a half screens of scrolling, step 2 the last one. They
          meet exactly: where the first ends, the second begins. */}
      <div
        ref={introRef}
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 ${plain ? "h-[100svh]" : "h-[250svh]"}`}
      />
      <div ref={coverRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]" />

      <div style={SETTLE} className={`sticky top-0 h-[100svh] overflow-hidden bg-mist ${SIZES}`}>
        {/* Decoration: gradient blobs (no blur filter) drifting as CSS animations */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div
            className="blob animate-drift absolute -left-[20rem] -top-[16rem] h-[54rem] w-[54rem] [--blob:rgba(217,191,225,0.7)] [--drift-x:50px] [--drift-y:40px] [--drift-time:17s]"
          />
          <div
            className="blob animate-drift absolute -right-[22rem] top-[4%] h-[54rem] w-[54rem] [--blob:rgba(139,71,155,0.2)] [--drift-x:-60px] [--drift-y:-30px] [--drift-time:20s]"
          />
        </div>

        {/* ---------------------------------------------------- Headline
            It comes in with CSS animations (animate-word-in / animate-rise-in),
            so it starts at the first paint. */}
        <m.div
          style={{ y: textY, opacity: textOpacity }}
          className="absolute inset-x-0 top-0 flex h-[var(--hero-top)] flex-col justify-end pb-8 pt-24 lg:pb-12"
        >
          <Wrap>
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <div className="animate-rise-in max-lg:[@media(max-height:560px)]:hidden">
                  <Eyebrow>{hero.label}</Eyebrow>
                </div>
                <SplitWords
                  as="h1"
                  css
                  delay={0.05}
                  stagger={0.07}
                  parts={hero.headline}
                  className="mt-5 font-display text-[clamp(1.9rem,min(9.6vw,5.8svh),3.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink lg:text-[clamp(2.6rem,min(6vw,9.6svh),5.6rem)]"
                />
              </div>

              <div className="lg:col-span-4 lg:pb-2">
                <p
                  className="animate-rise-in max-w-md text-base leading-relaxed text-ink-soft sm:text-lg max-lg:[@media(max-height:760px)]:hidden lg:[@media(max-height:700px)]:hidden [--in-delay:0.15s]"
                >
                  {hero.lead}
                </p>
                <div
                  className="animate-rise-in mt-6 flex flex-wrap items-center gap-2 sm:gap-3 [--in-delay:0.3s]"
                >
                  {/* a little smaller on phones, so both fit side by side */}
                  <Magnetic>
                    <PillButton href={site.contactPage} className="max-sm:!pl-4 max-sm:!text-sm">
                      {hero.primary}
                    </PillButton>
                  </Magnetic>
                  {/* the second button is left out on narrow phones */}
                  <Magnetic strength={0.2} className="max-[419px]:hidden">
                    <PillButton href="#services" variant="ghost" className="max-sm:!pl-4 max-sm:!text-sm">
                      {hero.secondary}
                    </PillButton>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Wrap>
        </m.div>

        {/* ------------------------------------------------ Results page
            The outer box only plays the entrance (a CSS animation); the
            scroll moves the box inside it. The outer box fills the screen, so
            it lets clicks through: only the visible plum page (the clipped
            box) catches them, and the buttons above it stay clickable. */}
        <div className="animate-panel-in pointer-events-none absolute inset-0 z-20">
          <m.div
            style={{ transform: pageMove, clipPath }}
            className="pointer-events-auto absolute inset-0 bg-plum text-white will-change-transform"
          >
            {/* The slow layer: everything on the results page */}
            <m.div style={{ y: slowY }} className="absolute inset-0">
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="blob absolute -right-[21rem] -top-[15rem] h-[62rem] w-[62rem] [--blob:rgba(139,71,155,0.5)]" />
                <div className="blob absolute -bottom-[24rem] -left-[16rem] h-[48rem] w-[48rem] [--blob:rgba(185,138,198,0.2)]" />
              </div>

              <Wrap className="relative">
                <m.div
                  style={{ transform: contentMove }}
                  className="grid origin-top grid-cols-1 pt-[var(--pad)] will-change-transform lg:grid-cols-12 lg:gap-10"
                >
                  {/* Your position: the number counts from 5 to 1 */}
                  <div className="flex h-[var(--head)] items-start justify-between gap-4 lg:col-span-5 lg:block lg:h-auto">
                    <div>
                      <Eyebrow tone="dark" className="max-lg:hidden">
                        {hero.positionLabel}
                      </Eyebrow>
                      <span className="block font-code text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 lg:hidden">
                        {hero.positionLabel}
                      </span>
                      <p
                        aria-hidden
                        className="mt-1.5 flex font-display text-[4rem] font-medium leading-none tracking-[-0.05em] lg:mt-6 lg:text-[clamp(5rem,min(11vw,21svh),10rem)]"
                      >
                        <span className="text-orchid-soft">#</span>
                        <span className="block h-[1em] overflow-hidden">
                          <m.span style={{ y: counterY }} className="block will-change-transform">
                            {Array.from({ length: PLACES }, (_, i) => (
                              <span key={i} className="block h-[1em] tabular-nums">
                                {PLACES - i}
                              </span>
                            ))}
                          </m.span>
                        </span>
                      </p>
                    </div>

                    <div
                      className={`max-w-[11.5rem] pt-0.5 text-right lg:mt-7 lg:max-w-md lg:pt-0 lg:text-left ${
                        plain ? "lg:invisible" : ""
                      }`}
                    >
                      <h2 className="font-display text-[15px] font-medium leading-snug tracking-[-0.01em] sm:text-lg lg:text-[clamp(1.4rem,2.1vw,1.95rem)] lg:leading-[1.14] lg:tracking-[-0.03em]">
                        {hero.caption}
                      </h2>
                      <p className="mt-4 hidden text-lg leading-relaxed text-white/75 lg:block">
                        {hero.captionText}
                      </p>
                    </div>
                  </div>

                  {/* The search bar and the list of results (a picture, not real content) */}
                  <div aria-hidden className="lg:col-span-7">
                    <div className="flex h-[var(--search)] items-center gap-3 rounded-lg bg-white pl-4 pr-1.5 text-ink shadow-[0_24px_50px_-24px_rgba(20,6,28,0.9)] lg:pl-5">
                      <FiSearch className="shrink-0 text-lg text-orchid" />
                      <span className="relative min-w-0 flex-1 overflow-hidden whitespace-nowrap font-code text-sm lg:text-base">
                        <m.span style={{ clipPath: typedClip }} className="inline-block">
                          {QUERY}
                        </m.span>
                        <m.span
                          style={{ transform: caretMove }}
                          className="animate-caret absolute left-0 top-1/2 -mt-[0.6em] block h-[1.2em] w-[2px] bg-plum"
                        />
                      </span>
                      <span className="grid h-[calc(var(--search)-0.75rem)] shrink-0 place-items-center rounded-md bg-plum px-5 text-xs font-medium text-white max-sm:hidden">
                        Search
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-[1.25rem_1fr] gap-x-2 lg:grid-cols-[1.75rem_1fr] lg:gap-x-3">
                      {/* the positions stay where they are, the results move */}
                      <div className="flex flex-col gap-[var(--gap)]">
                        {Array.from({ length: PLACES }, (_, i) => (
                          <span
                            key={i}
                            className="flex h-[var(--row)] items-center font-code text-xs tabular-nums text-white/55"
                          >
                            {i + 1}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-col gap-[var(--gap)]">
                        {OTHERS.map((bars, index) => (
                          <OtherResult key={index} index={index} bars={bars} climbed={climbed} />
                        ))}

                        {/* Your website: starts last, ends first */}
                        <m.div
                          style={{ transform: youMove }}
                          className="relative z-10 flex h-[var(--row)] items-center gap-3 rounded-xl bg-white px-3.5 text-ink shadow-[0_26px_50px_-18px_rgba(20,6,28,0.9)] will-change-transform lg:gap-4 lg:px-5"
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-plum text-sm text-white lg:h-10 lg:w-10 lg:text-base">
                            <FiArrowUp />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-display text-base font-medium leading-tight tracking-[-0.01em] lg:text-lg">
                              {hero.siteTitle}
                            </span>
                            <span className="block truncate font-code text-[11px] text-orchid">{hero.siteUrl}</span>
                          </span>
                          <m.span
                            style={{ opacity: topOpacity }}
                            className="shrink-0 rounded-md bg-petal px-3 py-1.5 font-code text-[10px] font-semibold uppercase tracking-[0.16em] text-plum max-sm:hidden"
                          >
                            {hero.topLabel}
                          </m.span>
                        </m.div>
                      </div>
                    </div>
                  </div>
                </m.div>
              </Wrap>
            </m.div>

            {/* The results page darkens a little while it is being covered */}
            <m.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default SEOHero;
