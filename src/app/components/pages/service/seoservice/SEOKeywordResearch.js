"use client";

/* Our SEO services: five cards, the SEO strategy card tall in the middle.

   Scroll effect: the grid folds open. Every card follows its own way up the
   screen: it starts folded away and lies flat by the time it reaches the
   middle of the screen.

     wide screens (3 columns)  the cards on the left and right swing in like
                               two doors, hinged on the outer edges, while
                               the tall card in the middle grows to full size
     smaller screens           every card stands up from lying on its back

   The photo in the tall card slides inside its frame while it is on screen,
   and the dashed frames around the icons pulse (they stop while the section is
   off screen).

   The plain version (animations turned off in the system) shows the same
   grid standing still. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useSpring, useTransform } from "framer-motion";
import { usePauseOffscreen } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../../home/ui";
import { photoUrl, services } from "./data";

const ITEMS = services.items;
const two = (n) => String(n).padStart(2, "0");
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

/* How a card is folded away before it opens:
     --rx      how far it lies back (turned around its bottom edge)
     --ry      how far it is swung open like a door
     --shrink  how much smaller it is (0.1 = 10%)
   Below the 3-column layout every card just lies back. */
const FOLD_BASE = "origin-bottom [--rx:44deg] [--ry:0deg] [--shrink:0.06]";
const FOLD_WIDE = {
  left: "xl:origin-left xl:[--rx:0deg] xl:[--ry:46deg] xl:[--shrink:0]",
  middle: "xl:origin-center xl:[--rx:0deg] xl:[--ry:0deg] xl:[--shrink:0.22]",
  right: "xl:origin-right xl:[--rx:0deg] xl:[--ry:-46deg] xl:[--shrink:0]",
};
// Which column a card is in on wide screens, by its place in the list
// (the tall card takes the middle column of both rows).
const COLUMN = ["left", "middle", "right", "left", "right"];

function ServiceCard({ item, index, plain }) {
  const ref = useRef(null);
  const Icon = item.icon;

  // 0 -> 1 while the card comes up from the bottom edge to the middle of the screen
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start 0.5"] });
  // a soft spring, so the cards swing instead of following the wheel rigidly
  const opening = useSpring(arrive, { stiffness: 120, damping: 26, mass: 0.5 });
  // 1 = folded away, 0 = open
  const folded = useTransform(opening, (v) => (plain ? 0 : 1 - v));
  const fold = useMotionTemplate`perspective(1300px) rotateX(calc(var(--rx) * ${folded})) rotateY(calc(var(--ry) * ${folded})) scale(calc(1 - var(--shrink) * ${folded}))`;
  const opacity = useTransform(opening, (v) => (plain ? 1 : clamp01(v / 0.4)));

  // 0 -> 1 over the whole time the card is on screen (for the photo)
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(pass, (v) => (plain ? "0%" : `${-9 + 18 * v}%`));

  return (
    // The outer box keeps its place in the layout (it is what gets measured);
    // only the card inside it moves.
    <div ref={ref} className={item.featured ? "xl:row-span-2" : undefined}>
      <m.article
        style={{ transform: fold, opacity }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-xl border p-7 will-change-transform sm:p-8 ${FOLD_BASE} ${
          FOLD_WIDE[COLUMN[index] ?? "left"]
        } ${
          item.featured
            ? "border-plum bg-plum text-white"
            : "min-h-[17rem] border-line bg-cloud text-ink transition-colors duration-500 hover:border-orchid-soft"
        }`}
      >
        <div className="flex items-start justify-between">
          {/* Icon with a dashed frame that keeps pulsing */}
          <span className="relative grid h-16 w-16 place-items-center">
            <span
              aria-hidden
              className={`animate-glow absolute -inset-2 rounded-[20px] border border-dashed ${
                item.featured ? "border-white/45" : "border-orchid-soft"
              }`}
            />
            <span
              className={`grid h-full w-full place-items-center rounded-xl text-2xl transition-transform duration-500 ease-out-expo group-hover:scale-110 ${
                item.featured ? "bg-white text-plum" : "bg-plum text-white"
              }`}
            >
              <Icon aria-hidden />
            </span>
          </span>
          <span
            className={`font-code text-xs tracking-[0.18em] ${item.featured ? "text-white/60" : "text-ink-mute"}`}
          >
            {two(index + 1)}
          </span>
        </div>

        <h3 className="mt-9 font-display text-2xl font-medium tracking-[-0.02em] sm:text-[1.7rem]">{item.title}</h3>
        <p className={`mt-3 text-[17px] leading-[1.65] ${item.featured ? "text-white/80" : "text-ink-soft"}`}>
          {item.description}
        </p>

        {item.photo && (
          <div className="relative mt-8 min-h-[15rem] flex-1 overflow-hidden rounded-xl bg-orchid">
            <m.img
              style={{ y: photoY }}
              src={photoUrl(item.photo, 900)}
              srcSet={`${photoUrl(item.photo, 600)} 600w, ${photoUrl(item.photo, 900)} 900w, ${photoUrl(item.photo, 1400)} 1400w`}
              sizes="(min-width: 1280px) 28vw, (min-width: 768px) 44vw, 86vw"
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/20 to-transparent" />
          </div>
        )}
      </m.article>
    </div>
  );
}

function SEOKeywordResearch() {
  const sectionRef = useRef(null);
  const plain = usePlainVersion();
  usePauseOffscreen(sectionRef); // the pulsing frames stop while off screen

  return (
    <section ref={sectionRef} id="services" className="relative py-20 lg:py-28">
      <Wrap>
        <SectionHead
          index="03"
          eyebrow={services.label}
          parts={services.heading}
          description={services.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20 xl:grid-cols-3 xl:gap-6">
          {ITEMS.map((item, index) => (
            <ServiceCard key={item.title} item={item} index={index} plain={plain} />
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default SEOKeywordResearch;
