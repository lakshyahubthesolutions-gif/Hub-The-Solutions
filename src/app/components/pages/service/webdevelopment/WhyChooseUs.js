"use client";

/* "Why choose us": six photo strips that open one after another.

   The section stays in place while you scroll. The six reasons stand side by
   side as narrow strips of their photos. The strip whose turn it is opens
   wide and shows its text, then it closes again while the next one opens.
   The strips never stand still: at every point one is closing and the next
   one opening. Each photo keeps its size and place, the strip is a window
   that opens over it.

   On phones the strips lie on top of each other and open downwards.

   --step (below) = how much scrolling it takes to go from one reason to the
   next.

   The plain version (animations turned off in the system, or a phone held
   sideways) shows the six reasons as cards. */

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealGroup, RevealItem, SplitWords } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { Eyebrow, SectionHead, Wrap } from "../../home/ui";
import { photoUrl, reasons } from "./data";

const ITEMS = reasons.items;
const COUNT = ITEMS.length;
const STEP = "[--step:46svh] lg:[--step:52svh]";
// How much wider the open strip is than a closed one (a closed strip = 1).
const OPEN_SIZE = 7;
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
const two = (n) => String(n).padStart(2, "0");

function Photo({ item, className = "", style }) {
  return (
    <m.img
      style={style}
      src={photoUrl(item.photo, 1100)}
      srcSet={`${photoUrl(item.photo, 700)} 700w, ${photoUrl(item.photo, 1100)} 1100w, ${photoUrl(item.photo, 1600)} 1600w`}
      sizes="(min-width: 1024px) 58vw, 100vw"
      alt=""
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

// `place` counts the reasons as you scroll: 0 = the first strip is open,
// 1 = the second one, and everything in between.
function Strip({ item, index, place }) {
  // 1 = this strip is the open one, 0 = closed
  const open = useTransform(place, (v) => Math.max(0, 1 - Math.abs(v - index)));
  const size = useTransform(open, (v) => 1 + (OPEN_SIZE - 1) * v);
  const textOpacity = useTransform(open, (v) => clamp01((v - 0.5) / 0.4));
  const textY = useTransform(open, (v) => (1 - clamp01((v - 0.5) / 0.5)) * 26);
  const labelOpacity = useTransform(open, (v) => 1 - clamp01(v / 0.35));
  const wash = useTransform(open, (v) => 0.7 - 0.4 * v); // closed strips are darker
  const photoScale = useTransform(open, (v) => 1.2 - 0.2 * v);

  return (
    <m.article
      style={{ flexGrow: size }}
      className="relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-xl bg-plum text-white"
    >
      {/* The photo has the size of an open strip and stays centred, so it is
          never squeezed while its strip changes size. */}
      <Photo
        item={item}
        style={{ scale: photoScale }}
        className="absolute left-1/2 top-1/2 h-[58svh] w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover lg:h-full lg:w-[58vw]"
      />
      <m.span aria-hidden style={{ opacity: wash }} className="absolute inset-0 bg-plum" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />

      {/* Closed: number and name. Sideways on desktop, in one line on phones. */}
      <m.div
        aria-hidden
        style={{ opacity: labelOpacity }}
        className="absolute inset-0 flex items-center gap-3 px-4 lg:flex-col lg:justify-between lg:px-0 lg:py-6"
      >
        <span className="font-code text-xs tracking-[0.2em] text-lilac">{two(index + 1)}</span>
        <span className="truncate font-display text-sm font-medium tracking-[-0.01em] lg:rotate-180 lg:text-lg lg:[writing-mode:vertical-rl]">
          {item.title}
        </span>
      </m.div>

      {/* Open: the full text. Its width is fixed, so the lines do not
          re-wrap while the strip opens and closes. */}
      <m.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute bottom-0 left-0 w-[calc(100vw_-_2.5rem)] p-5 sm:w-[calc(100vw_-_4rem)] lg:w-[min(34rem,46vw)] lg:p-9"
      >
        <span
          aria-hidden
          className="block font-display text-[clamp(2.6rem,min(6vw,11svh),5.5rem)] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)] max-lg:[@media(max-height:640px)]:hidden"
        >
          {two(index + 1)}
        </span>
        <h3 className="mt-3 max-w-[15em] font-display text-[clamp(1.3rem,min(2.6vw,4.6svh),2.3rem)] font-medium leading-[1.08] tracking-[-0.03em]">
          {item.title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/85 lg:mt-3 lg:text-base">{item.text}</p>
      </m.div>
    </m.article>
  );
}

function Scene() {
  const trackRef = useRef(null);
  const { scrollYProgress: pin } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const place = useTransform(pin, (v) => v * (COUNT - 1));

  return (
    <div
      ref={trackRef}
      className={`relative ${STEP}`}
      style={{ height: `calc(100svh + var(--step) * ${COUNT - 1})` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-clip">
        <Wrap className="flex h-full flex-col justify-center gap-4 pb-5 pt-[5.25rem] lg:gap-7 lg:pb-8 lg:pt-24">
          <div className="flex shrink-0 flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <div>
              <Eyebrow index="03">Why choose us</Eyebrow>
              <SplitWords
                as="h2"
                parts={reasons.heading}
                className="mt-4 font-display text-[clamp(1.7rem,min(3.6vw,6svh),3.2rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink max-lg:[@media(max-height:640px)]:hidden"
              />
            </div>
            <Reveal delay={0.15} className="hidden max-w-sm lg:block [@media(max-height:640px)]:hidden">
              <p className="leading-relaxed text-ink-soft">{reasons.description}</p>
            </Reveal>
          </div>

          {/* the strips: a row on desktop, a column on phones */}
          <div className="flex min-h-0 flex-1 flex-col gap-1.5 lg:max-h-[38rem] lg:flex-row lg:gap-3">
            {ITEMS.map((item, index) => (
              <Strip key={item.title} item={item} index={index} place={place} />
            ))}
          </div>

          {/* how far along the six reasons you are */}
          <span aria-hidden className="block h-px shrink-0 bg-line">
            <m.span style={{ scaleX: pin }} className="block h-px origin-left bg-plum" />
          </span>
        </Wrap>
      </div>
    </div>
  );
}

// The same six reasons without any scroll effect.
function ReasonCards() {
  return (
    <Wrap className="py-24 lg:py-32">
      <SectionHead
        index="03"
        eyebrow="Why choose us"
        parts={reasons.heading}
        description={reasons.description}
      />
      <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item, index) => (
          <RevealItem key={item.title}>
            <article className="h-full overflow-hidden rounded-xl border border-line bg-cloud">
              <div className="relative aspect-[16/10] overflow-hidden bg-plum">
                <Photo item={item} className="absolute inset-0 h-full w-full object-cover" />
                <span aria-hidden className="absolute inset-0 bg-plum/30" />
              </div>
              <div className="p-6 lg:p-7">
                <span className="font-code text-xs tracking-[0.2em] text-orchid">{two(index + 1)}</span>
                <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.025em] text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Wrap>
  );
}

function WhyChooseUs() {
  const plain = usePlainVersion();

  return (
    // scrollMarginTop 0: a link to this section stops with the scene exactly
    // at the top of the screen.
    <section id="why" className="relative scroll-mt-0">
      {plain ? <ReasonCards /> : <Scene />}
    </section>
  );
}

export default WhyChooseUs;
