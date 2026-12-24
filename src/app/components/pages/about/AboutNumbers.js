"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { CountUp, Reveal, ScrollFly, SplitWords, usePauseOffscreen } from "../../layouts/ui/Motion";
import { Eyebrow, Wrap } from "../home/ui";
import { stats } from "../home/data";
import { site } from "../../layouts/site";
import { numbers } from "./data";

/* Scroll movement of the four numbers (see ScrollFly): each one rises from
   further down than the one before it, so they arrive like a row of steps.
   y is in vw (percent of the screen width), rotate is in degrees. */
const FLIGHT = [
  { from: { y: 8, rotate: -3 }, to: { y: -3 } },
  { from: { y: 13, rotate: 3 }, to: { y: -5 } },
  { from: { y: 18, rotate: -3 }, to: { y: -7 } },
  { from: { y: 23, rotate: 3 }, to: { y: -9 } },
];

// Plum band with the same four figures as the home page (they come from home/data.js).
function AboutNumbers() {
  const ref = useRef(null);
  usePauseOffscreen(ref); // the drifting blobs stop while off screen

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // The big outlined company name slides sideways behind the numbers.
  const wordX = useTransform(scrollYProgress, [0, 1], ["6%", "-34%"]);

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
        <m.p
          style={{ x: wordX }}
          className="absolute bottom-[-0.14em] left-0 whitespace-nowrap font-display text-[clamp(7rem,21vw,19rem)] font-semibold uppercase leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.1)]"
        >
          {site.name}
        </m.p>
      </div>

      <Wrap className="relative">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow tone="dark">HTS in numbers</Eyebrow>
            </Reveal>
            <SplitWords
              as="h2"
              parts={numbers.heading}
              className="mt-6 font-display text-[clamp(2.1rem,4.6vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.035em]"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-white/75">{numbers.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-12 lg:mt-24 lg:grid-cols-4">
          {stats.map((item, i) => (
            <ScrollFly key={item.label} from={FLIGHT[i].from} to={FLIGHT[i].to}>
              <div className="h-full border-l border-white/20 pl-5 sm:pl-8">
                <span className="font-code text-[11px] uppercase tracking-[0.18em] text-white/55">
                  0{i + 1}
                </span>
                <p className="mt-6 font-display text-[clamp(2.8rem,6.4vw,5.6rem)] font-medium leading-none tracking-[-0.045em]">
                  <CountUp to={item.to} suffix={item.suffix} />
                </p>
                <p className="mt-3 text-sm text-white/75 sm:text-base">{item.label}</p>
              </div>
            </ScrollFly>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default AboutNumbers;
