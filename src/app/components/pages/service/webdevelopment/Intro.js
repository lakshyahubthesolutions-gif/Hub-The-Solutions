"use client";

/* What the service is, in short.

   Scroll effects:
     - the sentence under the heading "inks in" word by word as you scroll
       through it;
     - two rows of big words slide past each other, one to the left and one
       to the right, for as long as they are on screen;
     - the three points at the end start staggered, like steps, and line up
       while their top lines draw themselves.

   The plain version (animations turned off in the system) shows the same
   content standing still. */

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { ScrollFillText } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../../home/ui";
import { intro } from "./data";

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
const two = (n) => String(n).padStart(2, "0");

// One row of big words. The words are repeated, so the row is always much
// longer than the screen and can slide without running out.
function WordRow({ words, x, outlined = false }) {
  const list = [...words, ...words, ...words];

  return (
    <m.div style={{ x }} className="flex w-max items-center whitespace-nowrap will-change-transform">
      {list.map((word, i) => (
        <span
          key={i}
          className="flex items-center font-display text-[clamp(2.6rem,8vw,7.4rem)] font-medium leading-[1.12] tracking-[-0.045em]"
        >
          <span className={outlined ? "outlined" : "text-ink"}>{word}</span>
          <span className="mx-[0.38em] h-[0.15em] w-[0.15em] rounded-full bg-orchid" />
        </span>
      ))}
    </m.div>
  );
}

function Point({ point, index, progress, plain }) {
  // each column starts a step lower than the one before it
  const y = useTransform(progress, (v) => (plain ? 0 : (1 - clamp01(v / 0.75)) * (index + 1) * 44));
  // its top line draws itself, a little later for every next column
  const draw = useTransform(progress, (v) => (plain ? 1 : clamp01((v - index * 0.1) / 0.6)));

  return (
    <m.div style={{ y }} className="will-change-transform">
      <span className="block h-px bg-line">
        <m.span style={{ scaleX: draw }} className="block h-px origin-left bg-plum" />
      </span>
      <span className="mt-6 block font-display text-lg font-semibold tabular-nums text-orchid">
        {two(index + 1)}
      </span>
      <h3 className="mt-3 font-display text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-tight tracking-[-0.025em] text-ink">
        {point.title}
      </h3>
      <p className="mt-3 max-w-sm leading-relaxed text-ink-soft">{point.text}</p>
    </m.div>
  );
}

function Intro() {
  const rowsRef = useRef(null);
  const pointsRef = useRef(null);
  const plain = usePlainVersion();

  // 0 -> 1 over the whole time the two rows are on screen
  const { scrollYProgress: pass } = useScroll({ target: rowsRef, offset: ["start end", "end start"] });
  const rowOneX = useTransform(pass, (v) => (plain ? "-4%" : `${-1 - 27 * v}%`));
  const rowTwoX = useTransform(pass, (v) => (plain ? "-18%" : `${-28 + 27 * v}%`));

  // 0 -> 1 while the points come up from the bottom edge towards the middle
  const { scrollYProgress: arrive } = useScroll({ target: pointsRef, offset: ["start end", "start 0.4"] });

  return (
    // scrollMarginTop 0: the hero button brings this section exactly to the
    // top of the screen, so it covers the hero completely.
    <section id="intro" className="relative overflow-hidden pb-20 pt-24 lg:pb-28 lg:pt-32 scroll-mt-0">
      <Wrap>
        <SectionHead index="01" eyebrow="Web development services" parts={intro.heading} />
        <ScrollFillText
          text={intro.statement}
          className="mt-10 max-w-[23em] font-display text-[clamp(1.45rem,3vw,2.6rem)] font-medium leading-[1.24] tracking-[-0.025em] text-ink lg:mt-14"
        />
      </Wrap>

      <div ref={rowsRef} aria-hidden className="mt-14 lg:mt-20">
        <WordRow words={intro.rowOne} x={rowOneX} />
        <WordRow words={intro.rowTwo} x={rowTwoX} outlined />
      </div>

      <Wrap>
        <div ref={pointsRef} className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-20">
          {intro.points.map((point, index) => (
            <Point key={point.title} point={point} index={index} progress={arrive} plain={plain} />
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default Intro;
