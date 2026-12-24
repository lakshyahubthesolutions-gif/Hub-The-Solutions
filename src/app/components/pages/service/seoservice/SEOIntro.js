"use client";

/* Intro: what our SEO work does for a business, in four points.

   Scroll effect: a plum highlight travels down the list. A point is wiped
   over with plum from the left as it comes up to the middle of the screen,
   and the wipe moves on out to the right as it leaves, so the highlight is
   always on the point you are reading. Scrolling back up plays it in
   reverse.

   On desktop the text on the left stays in place while the points scroll
   past, and its counter rolls along with the highlight.

   The plain version (animations turned off in the system) shows the same
   list without the highlight. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import PillButton from "../../../layouts/ui/PillButton";
import { Reveal } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { site } from "../../../layouts/site";
import { SectionHead, Wrap } from "../../home/ui";
import { intro } from "./data";

const POINTS = intro.points;
const COUNT = POINTS.length;

// The band of the screen in which a point is highlighted: it starts when the
// top of the point passes the first line and ends when its bottom passes the
// second one (0 = top of the screen, 1 = bottom).
const BAND = ["start 0.68", "end 0.36"];
// The part of that journey the wipe needs to come in, and to leave again.
const WIPE = 0.3;

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
const two = (n) => String(n).padStart(2, "0");

// What is in a point. It is drawn twice: once on the light card and once,
// in white, on the plum highlight that is wiped over it.
function PointBody({ item, index, lit = false }) {
  return (
    <div className="flex items-start gap-5 p-6 sm:gap-8 sm:p-8">
      <span
        aria-hidden
        className={`font-display text-[clamp(2.4rem,4.6vw,3.8rem)] font-medium leading-none tracking-[-0.04em] ${
          lit ? "text-lilac" : "text-transparent [-webkit-text-stroke:1.5px_var(--color-orchid-soft)]"
        }`}
      >
        {two(index + 1)}
      </span>
      <div className="min-w-0">
        <h3
          className={`font-display text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-[1.75rem] ${
            lit ? "text-white" : "text-ink"
          }`}
        >
          {item.title}
        </h3>
        <p className={`mt-3 text-[17px] leading-[1.7] ${lit ? "text-white/80" : "text-ink-soft"}`}>
          {item.description}
        </p>
      </div>
    </div>
  );
}

function Point({ item, index, plain }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: BAND });

  // How much of the card the highlight leaves free: on its right while it
  // comes in, on its left while it goes out (in %).
  const right = useTransform(scrollYProgress, (v) => (plain ? 100 : 100 * (1 - clamp01(v / WIPE))));
  const left = useTransform(scrollYProgress, (v) => (plain ? 0 : 100 * clamp01((v - (1 - WIPE)) / WIPE)));
  const clipPath = useMotionTemplate`inset(0% ${right}% 0% ${left}%)`;

  return (
    <article
      ref={ref}
      className="relative overflow-hidden rounded-xl bg-cloud shadow-[inset_0_0_0_1px_var(--color-line)]"
    >
      <PointBody item={item} index={index} />
      <m.div
        aria-hidden
        style={{ clipPath }}
        className="pointer-events-none absolute inset-0 select-none bg-plum"
      >
        <PointBody item={item} index={index} lit />
      </m.div>
    </article>
  );
}

function SEOIntro() {
  const listRef = useRef(null);
  const plain = usePlainVersion();

  // 0 -> 1 while the highlight travels from the first point to the last
  const { scrollYProgress } = useScroll({ target: listRef, offset: BAND });
  // The counter turns over quickly, half-way between two points, so it is
  // never left standing between two numbers.
  const counterY = useTransform(scrollYProgress, (v) => {
    if (plain) return "0em";
    const at = Math.min(Math.max(v * COUNT - 0.5, 0), COUNT - 1);
    const passed = Math.floor(at);
    return `${-(passed + clamp01((at - passed - 0.3) / 0.4))}em`;
  });
  const lineScale = useTransform(scrollYProgress, (v) => (plain ? 1 : Math.max(v, 1 / COUNT)));

  return (
    // scrollMarginTop 0: a link to this section has to bring it right to the
    // top of the screen, so it covers the hero completely.
    <section id="intro" className="relative py-20 lg:py-28 scroll-mt-0">
      <Wrap>
        <SectionHead index="01" eyebrow={intro.label} parts={intro.heading} description={intro.description} />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.12] tracking-[-0.03em] text-plum">
                  {intro.title}
                </h3>
                <p className="mt-5 text-[17px] leading-[1.75] text-ink-soft">{intro.text}</p>
                <PillButton href={site.contactPage} className="mt-8">
                  {intro.button}
                </PillButton>
              </Reveal>

              {/* Counter and line: they follow the highlight (desktop only) */}
              <div aria-hidden className="mt-12 hidden items-center gap-5 lg:flex">
                <div className="flex font-code text-xs leading-none text-plum">
                  <span className="block h-[1em] overflow-hidden">
                    <m.span style={{ y: counterY }} className="block">
                      {POINTS.map((item, index) => (
                        <span key={item.title} className="block h-[1em]">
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

          <div ref={listRef} className="flex flex-col gap-3 lg:col-span-8 lg:gap-4">
            {POINTS.map((item, index) => (
              <Reveal key={item.title} y={28}>
                <Point item={item} index={index} plain={plain} />
              </Reveal>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default SEOIntro;
