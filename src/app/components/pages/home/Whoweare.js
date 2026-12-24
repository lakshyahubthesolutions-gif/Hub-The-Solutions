"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";
import PillButton from "../../layouts/ui/PillButton";
import {
  CountUp,
  EASE,
  Reveal,
  ScrollFillText,
  ScrollFly,
  usePauseOffscreen,
} from "../../layouts/ui/Motion";
import { Eyebrow, Wrap } from "./ui";
import { routes, stats } from "./data";

const BADGE_LETTERS = "DESIGN • DEVELOP • DEPLOY • SUPPORT • ".split("");

/* Scroll movement of the photo and the four stat cards (see ScrollFly):
   `from` = where it flies in from while scrolling into view,
   `to`   = where it drifts to while scrolling past.
   x / y are in vw (percent of the screen width), rotate is in degrees. */
const PHOTO_FLIGHT = { from: { x: -14, rotate: -3 }, to: { x: -7, rotate: 2 } }; // from the left

const CARD_FLIGHT = [
  { from: { y: -12, rotate: -6 }, to: { y: -6, rotate: 4 } }, // 01  from the top
  { from: { x: 16, rotate: 6 }, to: { x: 6, rotate: -4 } }, //   02  from the right
  { from: { y: 12, rotate: 5 }, to: { y: 6, rotate: -4 } }, //   03  from the bottom
  { from: { x: 20, rotate: -6 }, to: { x: 7, rotate: 5 } }, //   04  from the right
];

// Circular text that spins around an arrow. Every letter is turned to its
// own place on the circle. (A <textPath> lost its path when the section was
// streamed into the page, and the text was not drawn at all.)
function SpinBadge() {
  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 200 200" className="animate-spin-slow h-full w-full [--spin-time:18s]" aria-hidden>
        <g textAnchor="middle" className="fill-plum font-code text-[15.5px]">
          {BADGE_LETTERS.map((letter, i) => (
            <text key={i} x="100" y="22" transform={`rotate(${(i * 360) / BADGE_LETTERS.length} 100 100)`}>
              {letter}
            </text>
          ))}
        </g>
      </svg>
      <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-plum text-2xl text-white">
        <FiArrowDownRight />
      </span>
    </div>
  );
}

function Whoweare() {
  const sectionRef = useRef(null);
  usePauseOffscreen(sectionRef); // the spinning badge stops while off screen

  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  // The photo is taller than its frame and slides inside it while scrolling.
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section ref={sectionRef} id="about" className="relative py-20 lg:py-28">
      <Wrap>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-row items-start justify-between gap-6 lg:col-span-3 lg:flex-col lg:justify-start">
            <Reveal>
              <Eyebrow index="01">Who we are</Eyebrow>
            </Reveal>
            <Reveal delay={0.15} className="lg:mt-10">
              <SpinBadge />
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <ScrollFillText
              className="font-display text-[clamp(1.6rem,3.3vw,3rem)] font-medium leading-[1.16] tracking-[-0.03em] text-ink"
              text="We are a modern web development company focused on building *high-performance* *websites,* *web* *applications,* and custom digital solutions for startups and businesses."
            />
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
              <PillButton href={routes.about}>Learn more</PillButton>
              <PillButton href={routes.about} variant="ghost">
                Our team
              </PillButton>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:mt-24 lg:grid-cols-12">
          {/* Photo: flies in from the left, with reveal + inner parallax */}
          <ScrollFly className="lg:col-span-7" from={PHOTO_FLIGHT.from} to={PHOTO_FLIGHT.to}>
            <div ref={imageRef} className="relative h-full">
              <m.div
                className="relative h-[320px] overflow-hidden rounded-xl sm:h-[440px] lg:h-full lg:min-h-[480px]"
                initial={{ clipPath: "inset(18% 12% 18% 12% round 12px)", opacity: 0 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.3, ease: EASE }}
              >
                <m.img
                  style={{ y: imageY }}
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=75&w=1100&auto=format&fit=crop"
                  alt="Our team working together on a project"
                  loading="lazy"
                  className="absolute inset-x-0 top-0 h-[114%] w-full object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-plum/55 via-plum/10 to-transparent" />
              </m.div>

              <m.div
                style={{ y: cardY }}
                className="absolute -bottom-6 right-4 rounded-xl border border-line bg-cloud px-6 py-5 shadow-[0_30px_60px_-25px_rgba(75,33,93,0.5)] sm:right-8"
              >
                <p className="font-display text-4xl font-semibold tracking-tight text-plum">
                  <CountUp to={320} suffix="+" />
                </p>
                <p className="mt-1 text-sm text-ink-soft">Projects delivered</p>
              </m.div>
            </div>
          </ScrollFly>

          {/* Stats: each card flies in from its own direction */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-5">
            {stats.map((item, i) => (
              <ScrollFly key={item.label} from={CARD_FLIGHT[i].from} to={CARD_FLIGHT[i].to}>
                <div
                  className={`group flex h-full min-h-[170px] flex-col justify-between rounded-xl border p-6 transition-colors duration-500 lg:min-h-[228px] ${
                    i === 0
                      ? "border-plum bg-plum text-white"
                      : "border-line bg-cloud text-ink hover:border-orchid-soft"
                  }`}
                >
                  <span
                    className={`font-code text-[11px] uppercase tracking-[0.18em] ${i === 0 ? "text-white/60" : "text-ink-mute"}`}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-medium leading-none tracking-[-0.04em]">
                      <CountUp to={item.to} suffix={item.suffix} />
                    </p>
                    <p className={`mt-2 text-sm ${i === 0 ? "text-white/75" : "text-ink-soft"}`}>{item.label}</p>
                  </div>
                </div>
              </ScrollFly>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default Whoweare;
