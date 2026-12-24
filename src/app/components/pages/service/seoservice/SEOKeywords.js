"use client";

/* "Be found for the words your customers type": a plum band with three rows
   of example searches.

   Scroll effect (sideways): the rows slide past each other for as long as
   the band is on screen. The first and the third row move to the left, the
   second one to the right, each at its own speed. They follow the scroll
   directly: scroll back up and they slide back.

   --travel (below) = how far a row moves in total.

   The plain version (animations turned off in the system) shows the rows
   standing still. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useSpring, useTransform } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import PillButton from "../../../layouts/ui/PillButton";
import { Reveal, SplitWords, usePauseOffscreen } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { site } from "../../../layouts/site";
import { Eyebrow, Wrap } from "../../home/ui";
import { keywords } from "./data";

const TRAVEL = "[--travel:15rem] sm:[--travel:24rem] lg:[--travel:38rem]";
// How much of --travel each row uses: they do not all move at the same speed.
const SPEED = [1, 0.8, 0.62];

function Query({ text }) {
  const picked = text.startsWith("*");

  return (
    <span
      className={`flex shrink-0 items-center gap-3 rounded-xl border py-3 pl-4 pr-6 font-display text-base font-medium tracking-[-0.01em] sm:py-3.5 sm:pl-5 sm:pr-7 sm:text-xl lg:text-[1.4rem] ${
        picked ? "border-white bg-white text-plum" : "border-white/20 bg-white/[0.06] text-white/85"
      }`}
    >
      <span
        className={`grid h-8 w-8 place-items-center rounded-md text-sm sm:h-9 sm:w-9 sm:text-base ${
          picked ? "bg-plum text-white" : "bg-white/10 text-lilac"
        }`}
      >
        <FiSearch />
      </span>
      {text.replace("*", "")}
    </span>
  );
}

// One row of searches. The list is repeated, so the row is always much
// longer than the screen and can slide without running out.
function QueryRow({ queries, index, progress, plain }) {
  const toLeft = index % 2 === 0;
  // The part of its travel the row has behind it: rows that move to the left
  // go 0 -> -1, rows that move to the right -1 -> 0.
  const shift = useTransform(progress, (v) => {
    if (plain) return -0.5;
    return (toLeft ? -v : v - 1) * SPEED[index % SPEED.length];
  });
  const move = useMotionTemplate`translateX(calc(${shift} * var(--travel)))`;

  return (
    <m.div style={{ transform: move }} className="-ml-10 flex w-max gap-3 will-change-transform sm:gap-4">
      {[...queries, ...queries].map((text, i) => (
        <Query key={i} text={text} />
      ))}
    </m.div>
  );
}

function SEOKeywords() {
  const ref = useRef(null);
  const plain = usePlainVersion();
  usePauseOffscreen(ref); // the drifting blobs stop while off screen

  // 0 -> 1 from the first pixel of the band showing to the last one leaving
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // a soft spring, so the rows glide instead of following the wheel rigidly
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });

  return (
    <section ref={ref} className="relative overflow-hidden bg-plum py-20 text-white lg:py-28">
      {/* Decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="blob animate-drift absolute -right-[20rem] -top-[22rem] h-[56rem] w-[56rem] [--blob:rgba(139,71,155,0.55)] [--drift-x:-60px] [--drift-y:50px] [--drift-time:15s]"
        />
        <div
          className="blob animate-drift absolute -bottom-[26rem] -left-[14rem] h-[50rem] w-[50rem] [--blob:rgba(185,138,198,0.25)] [--drift-x:70px] [--drift-y:0px] [--drift-time:19s]"
        />
      </div>

      <Wrap className="relative">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow tone="dark">{keywords.label}</Eyebrow>
            </Reveal>
            <SplitWords
              as="h2"
              parts={keywords.heading}
              className="mt-6 font-display text-[clamp(2.1rem,4.6vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.035em]"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-white/75">{keywords.description}</p>
          </Reveal>
        </div>
      </Wrap>

      {/* The rows (a picture of what people search for, not real content) */}
      <div aria-hidden className={`relative mt-12 space-y-3 sm:space-y-4 lg:mt-16 ${TRAVEL}`}>
        {keywords.rows.map((queries, index) => (
          <QueryRow key={index} queries={queries} index={index} progress={progress} plain={plain} />
        ))}
      </div>

      <Wrap className="relative">
        <Reveal className="mt-12 lg:mt-16">
          <PillButton href={site.contactPage} variant="light">
            {keywords.button}
          </PillButton>
        </Reveal>
      </Wrap>
    </section>
  );
}

export default SEOKeywords;
