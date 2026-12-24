"use client";

/* Featured projects: big cards that stack on top of each other.

   Every card stops when it reaches its place near the top of the screen. The
   next card then rises over it, and the card underneath shrinks back a
   little and dims, so the cards pile up like a deck with their top edges
   still showing. Each card arrives slightly turned and straightens out, and
   its photo zooms out and keeps drifting while the next card covers it.

   Something moves with every bit of scrolling: while one card rests, the next
   one is already on its way up. When the last card is in place the whole
   deck scrolls away.

   The plain version (animations turned off in the system, or a phone held
   sideways) shows the same cards as a simple list. */

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import PillButton from "../../layouts/ui/PillButton";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";
import { site } from "../../layouts/site";
import { SectionHead, Wrap } from "../home/ui";
import { FEATURED_COUNT, featured, photoUrl, projects } from "./data";

const CARDS = projects.slice(0, FEATURED_COUNT);
const COUNT = CARDS.length;
const two = (n) => String(n).padStart(2, "0");
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// How much a card shrinks and dims for every card that lies on top of it.
const SHRINK = 0.045;
const DIM = 0.1;

// The colours of the cards, used in turn.
const TONES = [
  { card: "border border-line bg-cloud text-ink", soft: "text-ink-mute", chip: "border-plum/20 text-plum", accent: "text-orchid", button: "primary" },
  { card: "bg-plum text-white", soft: "text-white/60", chip: "border-white/30 text-white", accent: "text-lilac", button: "light" },
  { card: "border border-line bg-petal text-ink", soft: "text-ink-mute", chip: "border-plum/25 text-plum", accent: "text-orchid", button: "primary" },
  { card: "bg-orchid text-white", soft: "text-white/70", chip: "border-white/35 text-white", accent: "text-white", button: "light" },
];

// Sizes of the deck. --top = where the first card stops, --gap = how much of
// each covered card stays visible above the next one, --h = height of a card,
// --pad = space above the first card (it centres the deck on tall screens).
const SIZES = "[--gap:12px] [--top:4.75rem] lg:[--gap:16px] lg:[--top:5.75rem]";
const DECK = {
  "--h": "min(46rem, calc(100svh - var(--top) - var(--gap) * 3 - 1.25rem))",
  "--pad": "max(var(--top), calc((100svh - var(--h) - var(--gap) * 3) / 2))",
};

function CardBody({ project, index, tone, photoStyle, numberStyle, textStyle, plain }) {
  const flip = index % 2 === 1; // every second card has its photo on the left

  return (
    <>
      {/* Photo */}
      <div
        className={`relative m-2.5 shrink-0 overflow-hidden rounded-xl bg-petal sm:m-3 ${
          plain ? "aspect-[16/10] lg:aspect-auto" : "h-[50%] lg:h-auto max-lg:[@media(max-height:640px)]:h-[40%]"
        } ${flip ? "" : "lg:order-last"}`}
      >
        <m.img
          style={photoStyle}
          src={photoUrl(project.photo, 1100)}
          srcSet={`${photoUrl(project.photo, 700)} 700w, ${photoUrl(project.photo, 1100)} 1100w, ${photoUrl(project.photo, 1600)} 1600w`}
          sizes="(min-width: 1024px) 50vw, 92vw"
          alt={`${project.title}, a ${project.category} project`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/55 via-plum/10 to-transparent" />
        <m.span
          aria-hidden
          style={numberStyle}
          className="absolute bottom-2 right-5 font-display text-[clamp(3.4rem,min(9vw,16svh),8rem)] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)] lg:bottom-4 lg:right-8"
        >
          {two(index + 1)}
        </m.span>
      </div>

      {/* Text */}
      <m.div
        style={textStyle}
        className="flex min-h-0 flex-1 flex-col justify-between gap-5 p-5 pt-3 sm:p-8 lg:p-12"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-baseline gap-2 font-code text-xs uppercase tracking-[0.22em]">
            <span className={`font-display text-lg font-semibold tracking-normal ${tone.accent}`}>
              {two(index + 1)}
            </span>
            <span className={tone.soft}>/ {two(COUNT)}</span>
          </span>
          <span
            className={`rounded-md border px-3 py-1.5 font-code text-[11px] uppercase tracking-[0.16em] ${tone.chip}`}
          >
            {project.category}
          </span>
        </div>

        <div>
          <h3 className="max-w-[11em] font-display text-[clamp(1.7rem,min(4.8vw,7.4svh),4.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            {project.title}
          </h3>
          <PillButton href={site.contactPage} variant={tone.button} className="mt-5 max-sm:!text-sm lg:mt-8">
            {featured.button}
          </PillButton>
        </div>
      </m.div>
    </>
  );
}

function StackCard({ project, index, enter, pin }) {
  const tone = TONES[index % TONES.length];
  const side = index % 2 === 0 ? 1 : -1;

  /* Where this card is in its journey:
       -1  it starts to rise from the bottom of the screen
        0  it has reached its place
        1  the next card lies on top of it, 2 = two cards, and so on
     The first card rises before the deck is pinned, so it follows `enter`. */
  const place = useTransform([enter, pin], ([e, p]) =>
    index === 0 && p <= 0 ? e - 1 : p * (COUNT - 1) - index
  );
  const rising = (v) => clamp(-v, 0, 1); // 1 -> 0 while it rises
  const covered = (v) => Math.max(v, 0); //  0 -> ... while cards pile up on it

  const scale = useTransform(place, (v) => 1 - covered(v) * SHRINK);
  const rotate = useTransform(place, (v) => rising(v) * 3.5 * side);
  const dim = useTransform(place, (v) => covered(v) * DIM);
  const photoScale = useTransform(place, (v) => 1.18 + rising(v) * 0.3);
  const photoY = useTransform(place, (v) => `${clamp(v, -1, 1) * -7}%`);
  const numberX = useTransform(place, (v) => `${clamp(v, -1, 1) * -5 * side}vw`);
  const textY = useTransform(place, (v) => rising(v) * 70);

  return (
    <m.article
      style={{ scale, rotate, marginTop: `calc(var(--gap) * ${index})` }}
      className={`relative flex h-[var(--h)] origin-top flex-col overflow-hidden rounded-xl shadow-[0_-22px_60px_-34px_rgba(42,21,51,0.55)] will-change-transform lg:grid lg:grid-cols-2 ${tone.card}`}
    >
      <CardBody
        project={project}
        index={index}
        tone={tone}
        photoStyle={{ scale: photoScale, y: photoY }}
        numberStyle={{ x: numberX }}
        textStyle={{ y: textY }}
      />
      {/* the card gets darker while other cards lie on top of it */}
      <m.span aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
    </m.article>
  );
}

// The same cards without any scroll effect.
function PlainCards() {
  return (
    <Wrap className="mt-12 space-y-6">
      {CARDS.map((project, index) => {
        const tone = TONES[index % TONES.length];
        return (
          <article
            key={project.title}
            className={`relative flex flex-col overflow-hidden rounded-xl lg:grid lg:min-h-[26rem] lg:grid-cols-2 ${tone.card}`}
          >
            <CardBody project={project} index={index} tone={tone} plain />
          </article>
        );
      })}
    </Wrap>
  );
}

function Deck() {
  const trackRef = useRef(null);
  // 0 -> 1 while the first card rises into the screen
  const { scrollYProgress: enter } = useScroll({ target: trackRef, offset: ["start end", "start start"] });
  // 0 -> 1 while the other cards pile up on it
  const { scrollYProgress: pin } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  return (
    <div ref={trackRef} style={DECK} className={`relative mt-10 lg:mt-14 ${SIZES}`}>
      {CARDS.map((project, index) => (
        // One screen per card. Each of these boxes stops at the top of the
        // screen and stays there until the last card has arrived.
        <div key={project.title} className="sticky top-0 h-[100svh] overflow-clip pt-[var(--pad)]">
          <Wrap>
            <StackCard project={project} index={index} enter={enter} pin={pin} />
          </Wrap>
        </div>
      ))}
    </div>
  );
}

function Portfoliyoproject() {
  const plain = usePlainVersion();

  return (
    // scrollMarginTop 0: the hero button "See the work" brings this section
    // exactly to the top of the screen, so it covers the hero completely.
    <section id="featured" className="relative pb-6 pt-24 lg:pt-32 scroll-mt-0">
      <Wrap>
        <SectionHead
          index="01"
          eyebrow="Featured work"
          parts={featured.heading}
          description={featured.description}
        />
      </Wrap>

      {plain ? <PlainCards /> : <Deck />}
    </section>
  );
}

export default Portfoliyoproject;
