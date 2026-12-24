"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { EASE, Reveal, ScrollFly, SplitWords } from "../../layouts/ui/Motion";
import { Eyebrow, Wrap, headingClass } from "../home/ui";
import { approach, principles } from "./data";

/* Scroll movement of the three cards (see ScrollFly): they fly in from the
   right, one tilted each way, and drift on while scrolling past.
   x is in vw (percent of the screen width), rotate is in degrees. */
const CARD_FLIGHT = [
  { from: { x: 16, rotate: 4 }, to: { x: 5, rotate: -3 } },
  { from: { x: 20, rotate: -4 }, to: { x: 6, rotate: 3 } },
  { from: { x: 24, rotate: 4 }, to: { x: 7, rotate: -3 } },
];

// Mission / vision / values. The heading and photo stay in place on desktop
// while the three cards scroll past.
function AboutArchitecture() {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <section className="relative py-20 lg:py-28">
      <Wrap>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow index="02">Our approach</Eyebrow>
              </Reveal>
              <SplitWords as="h2" parts={approach.heading} className={`mt-6 ${headingClass}`} />

              <div ref={frameRef} className="mt-10">
                <m.div
                  className="relative h-[260px] overflow-hidden rounded-xl sm:h-[340px] lg:h-[min(360px,calc(100svh-26rem))] lg:min-h-[220px]"
                  initial={{ clipPath: "inset(18% 12% 18% 12% round 12px)", opacity: 0 }}
                  whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.3, ease: EASE }}
                >
                  <m.img
                    style={{ y: imageY }}
                    src={approach.image}
                    alt="Modern architecture seen from below"
                    width={1000}
                    height={667}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-x-0 top-0 h-[114%] w-full object-cover"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-plum/60 via-plum/15 to-transparent" />
                </m.div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7 lg:gap-6">
            {principles.map((item, i) => (
              <ScrollFly key={item.tag} from={CARD_FLIGHT[i].from} to={CARD_FLIGHT[i].to}>
                <article className="group h-full rounded-xl border border-line bg-cloud p-7 transition-colors duration-500 hover:border-orchid-soft sm:p-9">
                  <div className="flex items-start gap-5 sm:gap-8">
                    {/* outlined number that fills in on hover */}
                    <span
                      aria-hidden
                      className="font-display text-[clamp(2.6rem,5vw,4.2rem)] font-medium leading-none tracking-[-0.04em] text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--color-orchid-soft)] group-hover:text-plum group-hover:[-webkit-text-stroke-color:var(--color-plum)]"
                    >
                      0{i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-code text-xs font-semibold uppercase tracking-[0.24em] text-orchid">
                        {item.tag}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-[17px] leading-[1.7] text-ink-soft">{item.description}</p>
                    </div>
                  </div>
                </article>
              </ScrollFly>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default AboutArchitecture;
