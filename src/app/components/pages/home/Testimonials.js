"use client";

/* Testimonials = one pinned scroll scene made of "shutters".

     1. While the section before this one is still on screen, a light-coloured
        shutter drops from the top and covers the whole screen. It is fast and
        lands hard: the scroll only triggers it, it does not follow the wheel.
     2. Once it has landed, the heading block moves into place.
     3. Scroll on and the next shutter drops, in a new colour, carrying one
        client review: the stars, then the quote, then the photo and name.
     4. The same again for every review. Scrolling back up lifts the shutters
        one by one.

   Visitors who prefer reduced motion get a plain list instead. */

import { Fragment, useEffect, useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { FiArrowDown } from "react-icons/fi";
import { CountUp, EASE, usePauseOffscreen, useScrollRange } from "../../layouts/ui/Motion";
import { useMotionOff } from "../../layouts/ui/useMediaQuery";
import { Eyebrow, SectionHead, Wrap } from "./ui";
import { rating, testimonials } from "./data";

/* ------------------------------------------------------------- Settings */

const DESCRIPTION =
  "We take pride in delivering exceptional digital solutions that help businesses grow and succeed.";

// Shutter colours: the heading screen first, then one per review (if there
// are more reviews than colours, the list starts over).
const INTRO_COLOR = "#EBDDF0";
const REVIEW_COLORS = ["#F8E9DC", "#DEE5F7", "#F6DEE9", "#E3DCF5"];

// Scroll distances, in % of the screen height.
const LEAD = 15; // how far the section before this one keeps scrolling before the first shutter drops
const STEP = 70; // how long each screen stays before the next shutter drops

// Shutter speed, in seconds.
const DROP_SECONDS = 0.55;
const LIFT_SECONDS = 0.4;

/* --------------------------------------------------------------- Timing */

const SCREENS = 1 + testimonials.length; // heading + one per review
const TOTAL = LEAD + SCREENS * STEP; // length of the pinned scroll

// The point of the pinned scroll (0..1) at which a screen's shutter drops.
const startOf = (screen) => (LEAD + screen * STEP) / TOTAL;

function shuttersDownAt(progress) {
  if (progress <= 0) return 0;
  let down = 0;
  while (down < SCREENS && progress >= startOf(down)) down += 1;
  return down;
}

/* ------------------------------------------------------------- Variants */

// Every piece has two states: "up" (shutter raised, piece hidden) and "down"
// (shutter landed, piece in place). The shutter passes the state on to
// everything inside it.

// Pieces are hidden again only after the shutter has lifted, so they ride up
// with it instead of blinking out.
const RESET = { duration: 0.01, delay: LIFT_SECONDS };
// Pieces start moving once the shutter has landed (+ their own delay).
const landed = (delay, duration = 0.8) => ({ duration, ease: EASE, delay: DROP_SECONDS + delay });

const shutter = {
  up: { y: "-104%", transition: { duration: LIFT_SECONDS, ease: [0.55, 0, 1, 0.45] } },
  // accelerates down, hits the bottom, bounces once
  down: {
    y: [null, "0%", "-2.2%", "0%"],
    transition: {
      duration: DROP_SECONDS,
      times: [0, 0.68, 0.84, 1],
      ease: ["easeIn", "easeOut", "easeIn"],
    },
  },
};

// The slat lines are visible while the shutter moves and fade once it lands.
const slats = {
  up: { opacity: 1, transition: { duration: 0.1 } },
  down: { opacity: 0, transition: { duration: 0.6, delay: DROP_SECONDS } },
};
const SLATS =
  "repeating-linear-gradient(to bottom, rgba(75,33,93,0.2) 0, rgba(75,33,93,0.2) 2px, rgba(75,33,93,0.08) 2px, rgba(75,33,93,0) 6svh)";

const rise = (delay = 0, distance = 36) => ({
  up: { opacity: 0, y: distance, transition: RESET },
  down: { opacity: 1, y: 0, transition: landed(delay) },
});

const fade = (delay = 0, to = 1) => ({
  up: { opacity: 0, transition: RESET },
  down: { opacity: to, transition: landed(delay, 1.2) },
});

const pop = (delay = 0) => ({
  up: { opacity: 0, scale: 0, rotate: -40, transition: RESET },
  down: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 420, damping: 18, delay: DROP_SECONDS + delay },
  },
});

const wordRise = (delay) => ({
  up: { y: "115%", transition: RESET },
  down: { y: "0%", transition: landed(delay, 0.75) },
});

// Uncovers from the top down, like a small shutter of its own.
const wipe = (delay) => ({
  up: { clipPath: "inset(0% 0% 100% 0%)", transition: RESET },
  down: { clipPath: "inset(0% 0% 0% 0%)", transition: landed(delay, 0.7) },
});

/* --------------------------------------------------------------- Pieces */

// Words that slide up out of a mask, one after another.
function Words({ text, start = 0, stagger = 0.03, className = "" }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom">
        <m.span
          variants={wordRise(start + i * stagger)}
          className={`inline-block ${className}`}
        >
          {word}
        </m.span>
      </span>{" "}
    </Fragment>
  ));
}

function Stars({ start = 0, className = "" }) {
  return (
    <div role="img" aria-label="Rated 5 out of 5" className={`flex gap-1.5 text-orchid ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <m.span key={i} variants={pop(start + i * 0.07)} className="inline-block">
          <FaStar />
        </m.span>
      ))}
    </div>
  );
}

// Thin line that fills as you scroll through the current screen.
function FillLine({ fill, className = "" }) {
  return (
    <span className={`block h-[3px] overflow-hidden bg-plum/15 ${className}`}>
      <m.span style={{ scaleX: fill }} className="block h-full origin-left bg-plum" />
    </span>
  );
}

function ScrollHint({ children }) {
  return (
    <span className="flex items-center gap-2 font-code text-[11px] font-semibold uppercase tracking-[0.22em] text-plum">
      {children}
      <FiArrowDown className="animate-bounce text-sm" />
    </span>
  );
}

/* -------------------------------------------------------------- Shutter */

function Shutter({ down, hidden, color, children }) {
  return (
    // Taller than the screen, so the bounce never opens a gap at the top.
    <m.div
      initial={false}
      animate={down ? "down" : "up"}
      variants={shutter}
      style={{ backgroundColor: color }}
      className={`absolute inset-x-0 bottom-0 h-[112svh] will-change-transform ${hidden ? "invisible" : ""}`}
    >
      <m.div
        aria-hidden
        variants={slats}
        style={{ backgroundImage: SLATS }}
        className="pointer-events-none absolute inset-0"
      />
      {/* bottom rail: leads the shutter on the way down, ends up below the screen */}
      <div aria-hidden className="absolute inset-x-0 top-full h-3 bg-plum" />

      <div className="absolute inset-x-0 bottom-0 h-[100svh]">{children}</div>
    </m.div>
  );
}

/* ------------------------------------------------------- Heading screen */

function Intro({ progress }) {
  const fill = useScrollRange(progress, [startOf(0), startOf(1)], [0, 1]);

  return (
    <Wrap className="flex h-full flex-col pb-[5svh] pt-[12svh] lg:pt-[7svh]">
      <m.div variants={rise(0, 20)}>
        <Eyebrow index="07">Client testimonials</Eyebrow>
      </m.div>

      <div className="my-auto grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
        <h2
          aria-label="What our clients say"
          className="font-display text-[16vw] font-medium leading-[0.96] sm:text-[clamp(3rem,9.4vw,8.6rem)] tracking-[-0.045em] text-ink lg:col-span-8"
        >
          <span aria-hidden className="block whitespace-nowrap">
            <Words text="What our" start={0.05} stagger={0.08} />
          </span>
          <span aria-hidden className="block whitespace-nowrap">
            <Words text="clients say" start={0.2} stagger={0.08} className="text-orchid" />
          </span>
        </h2>

        <div className="lg:col-span-4 lg:pb-4">
          <m.p
            variants={rise(0.4)}
            className="max-w-sm text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            {DESCRIPTION}
          </m.p>

          <m.div variants={rise(0.5)} className="mt-7 flex items-end gap-4 lg:mt-9">
            <p className="font-display text-6xl font-medium leading-none tracking-[-0.05em] text-plum lg:text-7xl">
              <CountUp to={rating.value} decimals={1} />
            </p>
            <div className="pb-1">
              <Stars start={0.6} />
              <p className="mt-1.5 text-sm text-ink-soft">Average rating out of {rating.outOf}</p>
            </div>
          </m.div>
        </div>
      </div>

      <m.div variants={rise(0.7, 20)}>
        <FillLine fill={fill} />
        <div className="mt-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {testimonials.map((person, i) => (
                <m.img
                  key={person.name}
                  src={person.image}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  variants={pop(0.8 + i * 0.07)}
                  style={{ borderColor: INTRO_COLOR }}
                  className="h-10 w-10 rounded-lg border-2 object-cover"
                />
              ))}
            </div>
            <span className="text-sm text-ink-soft">{testimonials.length} client stories</span>
          </div>
          <ScrollHint>Scroll</ScrollHint>
        </div>
      </m.div>
    </Wrap>
  );
}

/* -------------------------------------------------------- Review screen */

function Review({ person, index, next, progress }) {
  const range = [startOf(index + 1), startOf(index + 2)];
  const fill = useScrollRange(progress, range, [0, 1]);
  const drift = useScrollRange(progress, range, ["7%", "-7%"]);

  const number = `0${index + 1}`;
  const total = `0${testimonials.length}`;

  return (
    <Wrap className="relative flex h-full flex-col pb-[5svh] pt-[12svh] lg:pt-[7svh]">
      {/* big outlined number in the corner; drifts while you scroll */}
      <m.span
        aria-hidden
        variants={fade(0.2, 0.7)}
        style={{ y: drift }}
        className="outlined pointer-events-none absolute bottom-[11svh] right-4 select-none will-change-transform font-display text-[34vw] font-semibold leading-none tracking-[-0.06em] lg:-bottom-[0.14em] lg:right-8 lg:text-[23vw]"
      >
        {number}
      </m.span>

      <div className="relative flex items-center justify-between gap-6">
        <m.div aria-hidden variants={rise(0, 20)}>
          <Eyebrow index="07">Client testimonials</Eyebrow>
        </m.div>
        <m.span
          variants={rise(0.05, 20)}
          className="hidden font-code text-xs font-semibold tracking-[0.2em] text-plum sm:block"
        >
          {number} / {total}
        </m.span>
      </div>

      <figure className="relative my-auto grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <blockquote className="font-display text-[clamp(1.5rem,3.1vw,3rem)] font-medium leading-[1.18] tracking-[-0.025em] text-ink lg:order-2 lg:col-span-8">
          <Stars start={0.05} className="mb-6 text-lg lg:mb-8 lg:text-xl" />
          <span className="sr-only">{person.review}</span>
          <span aria-hidden>
            <Words text={`“${person.review}”`} start={0.3} stagger={0.028} />
          </span>
        </blockquote>

        <figcaption className="flex items-center gap-6 lg:order-1 lg:col-span-4 lg:flex-col lg:items-start lg:gap-8">
          <div className="relative shrink-0">
            <m.span
              aria-hidden
              variants={rise(0.95, 0)}
              className="absolute -bottom-2.5 -right-2.5 left-2.5 top-2.5 border border-plum/40"
            />
            <m.div
              variants={wipe(0.7)}
              className="relative h-20 w-20 overflow-hidden bg-white/60 sm:h-24 sm:w-24 lg:h-36 lg:w-36"
            >
              <img
                src={person.image}
                alt=""
                width={144}
                height={144}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </m.div>
            <m.span
              aria-hidden
              variants={pop(1.1)}
              className="absolute -bottom-4 -right-4 grid h-8 w-8 place-items-center bg-plum text-xs text-white lg:h-10 lg:w-10 lg:text-sm"
            >
              <FaQuoteLeft />
            </m.span>
          </div>

          <div>
            <m.span
              variants={rise(0.9, 24)}
              className="block font-display text-xl font-medium tracking-[-0.02em] text-ink lg:text-2xl"
            >
              {person.name}
            </m.span>
            <m.span variants={rise(0.98, 24)} className="mt-1 block text-sm text-ink-soft lg:text-base">
              {person.role}
            </m.span>
          </div>
        </figcaption>
      </figure>

      <m.div
        variants={rise(1.1, 20)}
        className="relative flex items-center justify-between gap-6 sm:justify-start sm:gap-10"
      >
        {/* one bar per review; the current one fills as you scroll */}
        <div aria-hidden className="flex w-full max-w-[15rem] shrink-0 items-center gap-2">
          {testimonials.map((item, i) =>
            i === index ? (
              <FillLine key={item.name} fill={fill} className="flex-[2]" />
            ) : (
              <span
                key={item.name}
                className={`block h-[3px] flex-1 ${i < index ? "bg-plum" : "bg-plum/15"}`}
              />
            )
          )}
        </div>

        <span className="font-code text-xs font-semibold tracking-[0.2em] text-plum sm:hidden">
          {number} / {total}
        </span>
        <span className="hidden sm:block">
          <ScrollHint>{next ? `Next · ${next.name}` : "Keep scrolling"}</ScrollHint>
        </span>
      </m.div>
    </Wrap>
  );
}

/* ---------------------------------------------------------------- Scene */

function TestimonialsScene() {
  const pinRef = useRef(null);
  const [down, setDown] = useState(0); // how many shutters are down

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => setDown(shuttersDownAt(progress)));

  /* Only the shutters that can be seen are drawn: the one on top, the one
     under it (it shows when the top one lifts) and the next one to drop.
     `settled` follows `down` once the shutters have stopped moving, so
     nothing disappears in the middle of a drop or a lift. */
  const [settled, setSettled] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(down), (DROP_SECONDS + 0.3) * 1000);
    return () => clearTimeout(timer);
  }, [down]);
  const firstDrawn = Math.min(down, settled) - 2;
  const lastDrawn = Math.max(down, settled);
  const isHidden = (screen) => screen < firstDrawn || screen > lastDrawn;

  usePauseOffscreen(pinRef); // the bouncing arrows stop while off screen

  return (
    // The section starts one screen early, so its (see-through) stage is
    // already pinned over the end of the section before it — that is what the
    // first shutter drops onto. Nothing here is clickable until then.
    <section
      id="testimonials"
      ref={pinRef}
      style={{ height: `${100 + TOTAL}svh` }}
      className="pointer-events-none relative z-10 -mt-[100svh]"
    >
      <div
        className={`sticky top-0 h-[100svh] overflow-hidden ${down > 0 ? "pointer-events-auto" : ""}`}
      >
        <Shutter down={down > 0} hidden={isHidden(0)} color={INTRO_COLOR}>
          <Intro progress={scrollYProgress} />
        </Shutter>

        {testimonials.map((person, i) => (
          <Shutter
            key={person.name}
            down={down > i + 1}
            hidden={isHidden(i + 1)}
            color={REVIEW_COLORS[i % REVIEW_COLORS.length]}
          >
            <Review
              person={person}
              index={i}
              next={testimonials[i + 1]}
              progress={scrollYProgress}
            />
          </Shutter>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------ Reduced-motion version */

function TestimonialsStatic() {
  return (
    <section id="testimonials" className="relative py-20 lg:py-28">
      <Wrap>
        <SectionHead
          index="07"
          eyebrow="Client testimonials"
          parts={[
            ["What our", ""],
            ["clients say", "text-orchid"],
          ]}
          description={DESCRIPTION}
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20">
          {testimonials.map((person) => (
            <figure key={person.name} className="border border-line bg-cloud p-7 lg:p-9">
              <div role="img" aria-label="Rated 5 out of 5" className="flex gap-1.5 text-orchid">
                {[0, 1, 2, 3, 4].map((i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-ink lg:text-2xl">
                “{person.review}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <img
                  src={person.image}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 object-cover"
                />
                <span>
                  <span className="block font-semibold text-ink">{person.name}</span>
                  <span className="block text-sm text-ink-soft">{person.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default function Testimonials() {
  return useMotionOff() ? <TestimonialsStatic /> : <TestimonialsScene />;
}
