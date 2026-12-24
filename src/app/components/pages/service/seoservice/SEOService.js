"use client";

/* "Built to rank": the four things a website needs before it can rank.

   Desktop: the picture on the left stays in place while the four texts
   scroll past on the right. Every time the next text comes up, its picture
   wipes in over the previous one from the bottom to the top. The pictures
   keep sliding inside the frame the whole time, the counter in the corner
   rolls along, and the text whose picture is showing is the one in full
   colour.

   Phones: one card per point. Its picture opens from the bottom up while it
   scrolls into view.

   --step (below) = how much scrolling one point gets on desktop.

   The plain version (animations turned off in the system, or a phone held
   sideways) shows the four points as simple cards. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { EASE, RevealGroup, RevealItem } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../../home/ui";
import { foundations, photoUrl } from "./data";

const ITEMS = foundations.items;
const COUNT = ITEMS.length;
const STEP = "lg:[--step:62svh]";
// The part of a point's journey up the screen that its picture needs to wipe in.
const WIPE = 0.8;

// How pale a text is while it is not its turn (1 = full colour).
const PALE = 0.26;
// A text gets its full colour when its top edge has come up to this height
// on the screen (0 = top edge, 1 = bottom edge)...
const FULL_FROM = 0.62;
// ...and the change takes this much of the screen. It loses its colour again
// over the same distance just before it reaches the top edge, which is the
// moment the next text gets its colour: the two swap.
const FADE = 0.16;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const clamp01 = (value) => clamp(value, 0, 1);
const two = (n) => String(n).padStart(2, "0");

function Photo({ item, sizes, style, className = "" }) {
  return (
    <m.img
      style={style}
      src={photoUrl(item.photo, 1100)}
      srcSet={`${photoUrl(item.photo, 700)} 700w, ${photoUrl(item.photo, 1100)} 1100w, ${photoUrl(item.photo, 1600)} 1600w`}
      sizes={sizes}
      alt=""
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

/* --------------------------------------------------- Desktop: the frame */

// One picture in the frame. `place` counts the points as they come up the
// screen: 0 = the first text enters at the bottom, 1 = the second one, ...
function FramePhoto({ item, index, place }) {
  // 0 -> 1 while this point's text comes up (the first picture is simply there)
  const arrive = useTransform(place, (v) => (index === 0 ? 1 : clamp01((v - index) / WIPE)));
  const cut = useTransform(arrive, (v) => 100 * (1 - v));
  const clipPath = useMotionTemplate`inset(${cut}% 0% 0% 0%)`;
  // the picture is a little too large for the frame and keeps sliding up in it
  const scale = useTransform(arrive, (v) => 1.32 - 0.16 * v);
  const y = useTransform(place, (v) => `${clamp(v - index, -1, 2) * -3}%`);

  return (
    <m.div style={{ clipPath }} className="absolute inset-0 will-change-[clip-path]">
      <Photo item={item} sizes="(min-width: 1024px) 46vw, 1px" style={{ scale, y }} />
    </m.div>
  );
}

function Frame({ place }) {
  // The counter rolls one line for every picture that wipes in. It turns over
  // in the middle of the wipe, and quickly, so it is never left half-turned.
  const counterY = useTransform(place, (v) => {
    let lines = 0;
    for (let index = 1; index < COUNT; index += 1) {
      lines += clamp01((clamp01((v - index) / WIPE) - 0.3) / 0.4);
    }
    return `${-lines}em`;
  });
  const lineScale = useTransform(place, (v) => clamp(v / COUNT, 1 / COUNT, 1));

  return (
    <div className="sticky top-[5.5rem] h-[calc(100svh-7.5rem)] max-h-[44rem]">
      <m.div
        className="relative h-full overflow-hidden rounded-xl bg-petal"
        initial={{ clipPath: "inset(14% 10% 14% 10% round 12px)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        {ITEMS.map((item, index) => (
          <FramePhoto key={item.title} item={item} index={index} place={place} />
        ))}
        {/* plum wash, so every photo fits the page's colours */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/75 via-plum/15 to-plum/5" />

        {/* Counter and line */}
        <div aria-hidden className="absolute inset-x-8 bottom-7 flex items-end gap-6 text-white">
          <div className="flex font-display text-[clamp(4rem,min(8vw,16svh),7.5rem)] font-semibold leading-none tracking-[-0.05em]">
            <span className="block h-[1em] overflow-hidden text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)]">
              <m.span style={{ y: counterY }} className="block">
                {ITEMS.map((item, index) => (
                  <span key={item.title} className="block h-[1em]">
                    {two(index + 1)}
                  </span>
                ))}
              </m.span>
            </span>
          </div>
          <div className="mb-4 flex flex-1 items-center gap-4">
            <div className="relative h-px flex-1 bg-white/30">
              <m.div style={{ scaleX: lineScale }} className="absolute inset-0 origin-left bg-white" />
            </div>
            <span className="font-code text-xs text-white/80">/ {two(COUNT)}</span>
          </div>
        </div>
      </m.div>
    </div>
  );
}

/* ------------------------------------------------------------- One point */

function Point({ item, index }) {
  const ref = useRef(null);
  const photoRef = useRef(null);

  // Desktop: 0 -> 1 while the top of the text travels from the bottom edge
  // of the screen to the top edge.
  const { scrollYProgress: rise } = useScroll({ target: ref, offset: ["start end", "start start"] });
  // Full colour from the moment its picture is most of the way in until the
  // next text takes over; pale before and after. (The last one keeps it.)
  const dim = useTransform(rise, (v) => {
    const top = 1 - v; // where the top edge of the text is: 1 = bottom of the screen, 0 = top
    const coming = 1 - clamp01((top - FULL_FROM) / FADE);
    const leaving = index === COUNT - 1 ? 1 : clamp01(top / FADE);
    return PALE + (1 - PALE) * Math.min(coming, leaving);
  });

  // Phones: 0 -> 1 while the picture comes up from the bottom edge to the middle
  const { scrollYProgress: arrive } = useScroll({ target: photoRef, offset: ["start end", "start 0.45"] });
  const cut = useTransform(arrive, (v) => 100 * (1 - v));
  const clipPath = useMotionTemplate`inset(${cut}% 0% 0% 0% round 0.75rem)`;
  const photoScale = useTransform(arrive, (v) => 1.4 - 0.25 * v);

  return (
    <m.article
      ref={ref}
      style={{ "--dim": dim }}
      className="flex flex-col justify-center lg:h-[var(--step)] lg:opacity-[var(--dim)]"
    >
      {/* Phones: the picture of this point */}
      <div ref={photoRef} className="relative mb-7 aspect-[16/10] lg:hidden">
        <m.div style={{ clipPath }} className="absolute inset-0 overflow-hidden rounded-xl bg-petal">
          <Photo item={item} sizes="(min-width: 1024px) 1px, 92vw" style={{ scale: photoScale }} />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/60 via-plum/10 to-transparent" />
        </m.div>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-display text-lg font-semibold tabular-nums text-orchid">{two(index + 1)}</span>
        <span aria-hidden className="h-px w-12 bg-gradient-to-r from-orchid to-plum/15" />
        <span className="font-code text-[11px] font-semibold uppercase tracking-[0.22em] text-plum">
          {foundations.label}
        </span>
      </div>
      <h3 className="mt-5 font-display text-[clamp(2rem,min(4.4vw,8svh),4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
        {item.title}
      </h3>
      <p className="mt-4 max-w-md text-[17px] leading-[1.7] text-ink-soft lg:mt-6 lg:text-lg">{item.description}</p>
    </m.article>
  );
}

function Scene() {
  const trackRef = useRef(null);
  // 0 when the first text enters at the bottom of the screen, 1 when the
  // last one has come all the way up
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end end"] });
  const place = useTransform(scrollYProgress, (v) => v * COUNT);

  return (
    <div className={`mt-12 lg:mt-10 lg:grid lg:grid-cols-2 lg:gap-16 ${STEP}`}>
      <div className="hidden lg:block">
        <Frame place={place} />
      </div>
      <div ref={trackRef} className="flex flex-col gap-14 lg:gap-0">
        {ITEMS.map((item, index) => (
          <Point key={item.title} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------- Plain version: four cards */

function PlainCards() {
  return (
    <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16">
      {ITEMS.map((item, index) => (
        <RevealItem key={item.title}>
          <article className="h-full overflow-hidden rounded-xl border border-line bg-cloud">
            <div className="relative aspect-[16/9] overflow-hidden bg-petal">
              <Photo item={item} sizes="(min-width: 640px) 44vw, 92vw" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/60 via-plum/10 to-transparent" />
            </div>
            <div className="p-7">
              <span className="font-code text-xs text-orchid">{two(index + 1)}</span>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{item.description}</p>
            </div>
          </article>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function SEOServices() {
  const plain = usePlainVersion();

  return (
    <section id="built-to-rank" className="relative pb-16 pt-10 lg:pb-10 lg:pt-16">
      <Wrap>
        <SectionHead
          index="02"
          eyebrow={foundations.label}
          parts={foundations.heading}
          description={foundations.description}
        />
        {plain ? <PlainCards /> : <Scene />}
      </Wrap>
    </section>
  );
}

export default SEOServices;
