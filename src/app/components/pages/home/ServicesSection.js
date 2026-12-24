"use client";

/* Services = one scroll scene.

     1. A plain plum screen rises and covers the whole screen. On it is one
        big phrase, centred.
     2. The screen stays pinned while you keep scrolling. Nothing waits: from
        the very moment it covers the screen the phrase shrinks and splits —
        first line to the left, second line to the right.
     3. At that same moment the first cards start to rise from the bottom over
        the pinned screen: the middle one first, then the ones on either side.
     4. When those three are in place the screen lets go, and the next three
        cards rise into place one after another.

   Phones show the cards in one column, so there the phrase moves to the top
   and the cards rise one by one. */

import { useRef } from "react";
import Link from "../../layouts/ui/IntentLink";
import {
  easeInOut,
  m,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowSwap } from "../../layouts/ui/PillButton";
import { RevealGroup, RevealItem } from "../../layouts/ui/Motion";
import { useIsDesktop, useMotionOff } from "../../layouts/ui/useMediaQuery";
import { Eyebrow, Wrap } from "./ui";
import { highlights, services } from "./data";

/* ------------------------------------------------------------- Settings */

// The big phrase on the plain screen (keep it to five words at most).
const PHRASE = ["Services built for", "modern businesses"];

const DESCRIPTION =
  "From idea to launch, we deliver end-to-end web solutions that are fast, scalable, and beautifully crafted.";

/* Numbers that differ between desktop (3 cards in a row) and phones.
   Everything in "svh" is a percentage of the screen height.

   rowTop      where the first row of cards ends up, measured from the top
   phraseTop   where the phrase ends up
   startScale  how many times bigger the phrase is while it is centred
   split       the part of the pinned scroll (0..1) during which the phrase moves.
               It starts at 0: a later start is a stretch of scrolling in
               which nothing moves, which feels like the page is stuck.

   rowTop is also set in CSS on the <section> (--row-top). Keep the two equal.

   The pinned scroll is exactly as long as the first row of cards needs to
   rise from the bottom edge of the screen to rowTop (see the height of the
   pin box in ServicesScene), so the first card appears the moment the plain
   screen has covered the screen. */
const DESKTOP = { rowTop: 46, phraseTop: 12, startScale: 2.5, split: [0, 0.85] };
const PHONE = { rowTop: 34, phraseTop: 17, startScale: 1.55, split: [0, 0.6] };

// Extra distance (svh) the left / middle / right card of the first row still
// has to travel when the cards appear: 0 = leads, bigger = arrives later.
const FIRST_ROW_DELAY = [12, 0, 24];
// The second row rises on its own, one card after another.
const SECOND_ROW_RISE = [8, 18, 28];
// Tilt (degrees) each card starts with; it straightens out as the card settles.
// Left column leans left, right column leans right, the middle one slightly.
const TILT = [-7, 4, 7];
const PHONE_TILT = 6; // phones: alternating left / right

const SPRING = { stiffness: 120, damping: 26, mass: 0.5 };
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* ------------------------------------------------------------ The phrase */

/* One line of the phrase. It is laid out at its FINAL place (small, at the
   side) and transformed back to "big and centred" while `big` is 1.
   The second line always sits one row (LINE_GAP) under the first, also at the
   end, so the two never run through each other on the way.

   big     motion value: 1 = big and centred, 0 = small and in its place
   side    "left" or "right": where the line ends up
   first   true for the first line, false for the second
   lift    svh between the phrase's final top and the middle of the screen */
const LINE_GAP = 1.12; // em between the top of line one and the top of line two

function PhraseLine({ children, big, side, first, lift, startScale, className = "" }) {
  const left = side === "left";

  const scale = useTransform(big, (v) => 1 + (startScale - 1) * v);
  // The wrapper is as wide as the page, so half of it reaches the centre...
  const wrapX = useTransform(big, (v) => `${(left ? 50 : -50) * v}%`);
  // ...and the line then steps back by half of its own (scaled) width.
  const x = useTransform([big, scale], ([v, s]) => `${(left ? -50 : 50) * v * s}%`);
  // Both lines travel down to the middle together; the first one also moves
  // up by however much it has grown, which keeps it clear of the second.
  const y = useTransform([big, scale], ([v, s]) =>
    first
      ? `calc(${lift * v}svh - ${LINE_GAP * v}em - ${100 * (s - 1)}%)`
      : `calc(${lift * v}svh - ${LINE_GAP * v}em)`
  );

  return (
    <m.span
      style={{ x: wrapX }}
      className={`absolute inset-x-0 block ${left ? "text-left" : "text-right"} ${className}`}
    >
      <m.span
        style={{ x, y, scale }}
        className={`inline-block whitespace-nowrap ${left ? "origin-top-left" : "origin-top-right"}`}
      >
        {children}
      </m.span>
    </m.span>
  );
}

/* ---------------------------------------------------------------- Cards */

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <Link
      href={service.href}
      className="group relative flex h-full flex-col overflow-hidden border border-line bg-cloud p-7 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo hover:-translate-y-2 hover:border-orchid hover:shadow-[0_40px_70px_-35px_rgba(20,6,28,0.9)] sm:p-8"
    >
      {/* Orchid wipe that grows out of the bottom-right corner on hover */}
      <span
        aria-hidden
        className="absolute inset-0 bg-orchid transition-[clip-path] duration-700 ease-out-expo [clip-path:circle(0%_at_100%_100%)] group-hover:[clip-path:circle(150%_at_100%_100%)]"
      />
      <span
        aria-hidden
        className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-lilac opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-50"
      />

      <div className="relative flex items-start justify-between">
        <span className="grid h-16 w-16 place-items-center rounded-xl bg-petal text-2xl text-plum transition-all duration-500 ease-out-expo group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-white/15 group-hover:text-white">
          <Icon />
        </span>
        <span className="font-code text-xs tracking-[0.18em] text-ink-mute transition-colors duration-500 group-hover:text-white/60">
          0{index + 1}
        </span>
      </div>

      <h3 className="relative mt-8 font-display text-2xl font-medium tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-white">
        {service.title}
      </h3>
      <p className="relative mt-3 leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-white/80">
        {service.description}
      </p>

      <div className="relative mb-7 mt-6 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line px-3 py-1 text-xs text-ink-soft transition-colors duration-500 group-hover:border-white/30 group-hover:text-white/90"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="relative mt-auto flex items-center justify-between border-t border-line pt-6 text-sm font-medium text-plum transition-colors duration-500 group-hover:border-white/25 group-hover:text-white">
        <span>Learn more</span>
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-plum text-base text-white transition-colors duration-500 group-hover:bg-white group-hover:text-plum">
          <ArrowSwap />
        </span>
      </div>
    </Link>
  );
}

// A first-row card. The whole row already rises with the page; `delay` is the
// extra distance this card starts behind, which shrinks to nothing by the
// time the pinned screen lets go.
function FirstRowCard({ pinned, delay, tilt = 0, children }) {
  const arrived = useTransform(pinned, (v) => easeInOut(clamp01(v / 0.95)));
  const y = useTransform(arrived, (a) => `${delay * (1 - a)}svh`);
  const rotate = useTransform(arrived, (a) => tilt * (1 - a));

  return (
    <m.div style={{ y, rotate }} className="h-full origin-bottom will-change-transform">
      {children}
    </m.div>
  );
}

// A card that rises into its place as it scrolls into view.
// rise = how far below it starts (svh), shift = how far to the side (vw),
// tilt = how far it is turned when it starts (degrees).
function RisingCard({ rise = 10, shift = 0, tilt = 0, children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.6"],
  });
  const progress = useSpring(scrollYProgress, SPRING);

  const y = useTransform(progress, (v) => `${rise * (1 - v)}svh`);
  const x = useTransform(progress, (v) => `${shift * (1 - v)}vw`);
  const rotate = useTransform(progress, (v) => tilt * (1 - v));
  const opacity = useTransform(progress, [0, 0.5, 1], [0, 1, 1]);

  return (
    // the outer div keeps its place in the layout (it is what gets measured)
    <div ref={ref} className="h-full">
      <m.div style={{ x, y, rotate, opacity }} className="h-full origin-bottom will-change-transform">
        {children}
      </m.div>
    </div>
  );
}

function Highlights() {
  return (
    <RevealGroup className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {highlights.map(({ icon: Icon, title, subtitle }) => (
        <RevealItem key={title} className="h-full">
          <div className="group flex h-full items-center gap-4 bg-cloud p-5 text-ink transition-colors duration-500 hover:bg-petal sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-line text-lg text-orchid transition-transform duration-500 ease-out-expo group-hover:rotate-[360deg]">
              <Icon />
            </span>
            <span>
              <span className="block font-medium text-ink">{title}</span>
              <span className="block text-sm text-ink-soft">{subtitle}</span>
            </span>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/* ---------------------------------------------------------------- Scene */

const phraseClass =
  "font-display text-[6.2vw] font-medium leading-[1.04] tracking-[-0.04em] sm:text-[4.2vw] lg:text-[clamp(1.8rem,3.4vw,3.2rem)]";

function ServicesScene() {
  const pinRef = useRef(null);
  const isDesktop = useIsDesktop(); // wide enough for the 3-column grid
  const set = isDesktop ? DESKTOP : PHONE;

  // 0 when the plain screen starts to rise from the bottom, 1 when it covers the screen
  const { scrollYProgress: enter } = useScroll({
    target: pinRef,
    offset: ["start end", "start start"],
  });
  // 0 when the screen gets pinned, 1 when it lets go
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  const pinned = useSpring(scrollYProgress, SPRING);

  // The phrase fades up while the plain screen arrives...
  const phraseOpacity = useTransform(enter, [0, 0.35, 0.85, 1], [0, 0, 1, 1]);
  const phraseRise = useTransform(enter, [0, 0.35, 0.85, 1], [70, 70, 0, 0]);
  // ...then goes from big and centred (1) to small and at the sides (0).
  const big = useTransform(pinned, [set.split[0], set.split[1]], [1, 0], { ease: easeInOut });

  // The label and the description only come in once the phrase has almost
  // reached its place, so the phrase never passes over them.
  const detailsOpacity = useTransform(big, [0, 0.12, 1], [1, 0, 0]);

  const lift = 50 - set.phraseTop;

  return (
    <section
      id="services"
      className="relative bg-plum text-white [--row-top:34svh] lg:[--row-top:46svh] scroll-mt-0"
    >
      {/* ----- The plain screen. The tall box around it is what keeps it pinned.
               Its height = one screen + the distance the first row of cards
               rises (from the bottom edge to --row-top). */}
      <div ref={pinRef} className="relative h-[calc(200svh-var(--row-top))]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <Wrap className="h-full">
            <div className="relative h-full">
              <m.div
                style={{ opacity: detailsOpacity }}
                className="absolute left-0 top-[12svh] lg:top-[6svh]"
              >
                <Eyebrow index="02" tone="dark">
                  What we do
                </Eyebrow>
              </m.div>

              <m.h2
                style={{ opacity: phraseOpacity, y: phraseRise }}
                className={`absolute inset-0 ${phraseClass}`}
              >
                <PhraseLine
                  first
                  big={big}
                  side="left"
                  lift={lift}
                  startScale={set.startScale}
                  className="top-[17svh] lg:top-[12svh]"
                >
                  {PHRASE[0]}
                </PhraseLine>{" "}
                {/* second line: right side on desktop; phones have no room for
                    that, so it stays on the left under the first line */}
                <PhraseLine
                  key={isDesktop ? "right" : "left"}
                  big={big}
                  side={isDesktop ? "right" : "left"}
                  lift={lift}
                  startScale={set.startScale}
                  className="top-[calc(17svh+1.12em)] text-lilac lg:top-[calc(12svh+1.12em)]"
                >
                  {PHRASE[1]}
                </PhraseLine>
              </m.h2>

              <m.p
                style={{ opacity: detailsOpacity }}
                className="absolute left-0 top-[25svh] hidden max-w-md text-lg leading-relaxed text-white/70 lg:block"
              >
                {DESCRIPTION}
              </m.p>

            </div>
          </Wrap>
        </div>
      </div>

      {/* ----- The cards. The negative margin makes them start early: the
               first row comes over the bottom edge at the moment the screen
               gets pinned, rises over it, and is --row-top from the top at
               the moment the screen lets go. */}
      <div className="relative z-10 mt-[calc(var(--row-top)-100svh)] pb-20 lg:pb-28">
        <Wrap>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const card = <ServiceCard service={service} index={index} />;
              const column = index % 3;

              if (isDesktop && index < 3) {
                return (
                  <FirstRowCard
                    key={service.title}
                    pinned={pinned}
                    delay={FIRST_ROW_DELAY[column]}
                    tilt={TILT[column]}
                  >
                    {card}
                  </FirstRowCard>
                );
              }

              if (isDesktop) {
                return (
                  <RisingCard key={service.title} rise={SECOND_ROW_RISE[column]} tilt={TILT[column]}>
                    {card}
                  </RisingCard>
                );
              }

              // Phones: the first card rises with the page, the rest come up one
              // by one, from the left and the right in turn.
              if (index === 0) {
                return (
                  <div key={service.title} className="h-full">
                    {card}
                  </div>
                );
              }
              return (
                <RisingCard
                  key={service.title}
                  rise={9}
                  shift={index % 2 === 0 ? -7 : 7}
                  tilt={index % 2 === 0 ? -PHONE_TILT : PHONE_TILT}
                >
                  {card}
                </RisingCard>
              );
            })}
          </div>

          <Highlights />
        </Wrap>
      </div>
    </section>
  );
}

/* A plain version without the scroll scene, for visitors who asked their
   device to reduce motion. */
function ServicesStatic() {
  return (
    <section id="services" className="relative bg-plum py-20 text-white lg:py-28">
      <Wrap>
        <Eyebrow index="02" tone="dark">
          What we do
        </Eyebrow>
        <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {PHRASE[0]} <span className="text-lilac">{PHRASE[1]}</span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">{DESCRIPTION}</p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <Highlights />
      </Wrap>
    </section>
  );
}

function ServicesSection() {
  return useMotionOff() ? <ServicesStatic /> : <ServicesScene />;
}

export default ServicesSection;
