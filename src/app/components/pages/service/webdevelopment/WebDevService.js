"use client";

/* "Smart digital solutions": the four things you get, one after another.

   The section stays in place while you scroll. On the left is the list of
   features: the one whose turn it is opens and shows its text. On the right
   is a moving picture for that feature (see FeatureDemos.js) that plays
   along with the scroll: a screen that shrinks to a phone, a speed score
   filling up, a search result climbing to first place, a phone filling in.

   Something moves with every bit of scrolling: each picture runs for the
   whole of its turn, and the next one fades in as the last one fades out.
   On phones the text is above the picture, one feature at a time.

   --step (below) = how much scrolling one feature gets.

   The plain version (animations turned off in the system, or a phone held
   sideways) shows the four features as a simple list. */

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { RevealGroup, RevealItem, SplitWords } from "../../../layouts/ui/Motion";
import { usePlainVersion } from "../../../layouts/ui/useMediaQuery";
import { Eyebrow, SectionHead, Wrap } from "../../home/ui";
import FeatureDemo from "./FeatureDemos";
import { features } from "./data";

const ITEMS = features.items;
const COUNT = ITEMS.length;
const STEP = "[--step:65svh] lg:[--step:72svh]";
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);
const two = (n) => String(n).padStart(2, "0");

// One picture on the stage. `place` counts the features as you scroll:
// 0 -> 1 is the first feature's turn, 1 -> 2 the second one's, and so on.
function StageDemo({ item, index, place }) {
  // 0 -> 1 during this feature's turn: this is what plays the picture
  const t = useTransform(place, (v) => clamp01(v - index));
  // visible during its turn; it swaps with its neighbours in a short cross-fade
  const opacity = useTransform(place, (v) => {
    const fromMiddle = v - (index + 0.5);
    if (index === 0 && fromMiddle < 0) return 1;
    if (index === COUNT - 1 && fromMiddle > 0) return 1;
    return clamp01((0.56 - Math.abs(fromMiddle)) / 0.12);
  });
  // and it drifts upwards a little for as long as it is there
  const y = useTransform(place, (v) => `${(index + 0.5 - v) * 6}%`);

  return (
    <m.div style={{ opacity, y }} className="absolute inset-0 px-[7%] pb-[13%] pt-[8%] lg:pb-[11%] lg:pt-[7%]">
      <FeatureDemo kind={item.demo} t={t} />
    </m.div>
  );
}

function Scene() {
  const trackRef = useRef(null);
  const { scrollYProgress: pin } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const place = useTransform(pin, (v) => v * COUNT);

  // Which feature's turn it is (the list on the left needs to know)
  const [active, setActive] = useState(0);
  useMotionValueEvent(place, "change", (v) => {
    const next = Math.min(COUNT - 1, Math.floor(v));
    setActive((current) => (current === next ? current : next));
  });

  return (
    <div ref={trackRef} className={`relative ${STEP}`} style={{ height: `calc(100svh + var(--step) * ${COUNT})` }}>
      <div className="sticky top-0 h-[100svh] overflow-clip">
        <Wrap className="grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-5 pb-5 pt-[5.25rem] lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-12 lg:pb-8 lg:pt-24">
          {/* ------------------------------------------------------ Text */}
          <div className="lg:col-span-5">
            <Eyebrow index="02">{features.eyebrow}</Eyebrow>
            <SplitWords
              as="h2"
              parts={features.heading}
              className="mt-4 font-display text-[clamp(1.8rem,min(3.8vw,6.4svh),3.4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink max-lg:[@media(max-height:700px)]:hidden lg:mt-6"
            />

            {/* Desktop: the whole list, the current feature open */}
            <ol className="relative mt-8 hidden lg:block [@media(max-height:680px)]:mt-5">
              <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line">
                <m.span style={{ scaleY: pin }} className="block h-full w-px origin-top bg-plum" />
              </span>
              {ITEMS.map((item, index) => {
                const open = index === active;
                return (
                  <li
                    key={item.title}
                    className={`py-3 pl-8 transition-opacity duration-500 [@media(max-height:680px)]:py-2 ${
                      open ? "opacity-100" : "opacity-45"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-code text-xs tracking-[0.2em] text-orchid">{two(index + 1)}</span>
                      <h3 className="font-display text-[clamp(1.25rem,min(1.9vw,3.6svh),1.75rem)] font-medium tracking-[-0.025em] text-ink">
                        {item.title}
                      </h3>
                    </div>
                    {/* opens and closes by animating the height of its row */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <p className="max-w-md overflow-hidden pl-[2.6rem] leading-relaxed text-ink-soft">
                        <span className="block pt-2">{item.text}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Phones: one feature at a time */}
            <div className="relative mt-4 h-[7.25rem] lg:hidden">
              {ITEMS.map((item, index) => (
                <div
                  key={item.title}
                  aria-hidden={index !== active}
                  className={`absolute inset-0 transition-[opacity,translate] duration-500 ${
                    index === active ? "opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-code text-xs tracking-[0.2em] text-orchid">
                      {two(index + 1)} / {two(COUNT)}
                    </span>
                    <h3 className="font-display text-xl font-medium tracking-[-0.025em] text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ----------------------------------------------------- Stage */}
          <div className="relative min-h-0 lg:col-span-7 lg:h-[min(72svh,37rem)]">
            <div
              aria-hidden
              className="relative h-full overflow-hidden rounded-xl border border-line bg-cloud"
            >
              {/* dotted paper */}
              <span className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--color-lilac)_1px,transparent_1px)] [background-size:22px_22px]" />
              {ITEMS.map((item, index) => (
                <StageDemo key={item.demo} item={item} index={index} place={place} />
              ))}
              {/* how far along the four features you are */}
              <span className="absolute inset-x-[7%] bottom-[5%] h-px bg-line">
                <m.span style={{ scaleX: pin }} className="block h-px origin-left bg-plum" />
              </span>
            </div>
          </div>
        </Wrap>
      </div>
    </div>
  );
}

// The same four features without any scroll effect.
function FeatureList() {
  return (
    <Wrap className="py-24 lg:py-32">
      <SectionHead index="02" eyebrow={features.eyebrow} parts={features.heading} />
      <RevealGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {ITEMS.map((item, index) => (
          <RevealItem key={item.title}>
            <div className="h-full rounded-xl border border-line bg-cloud p-7 lg:p-9">
              <span className="font-code text-xs tracking-[0.2em] text-orchid">{two(index + 1)}</span>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{item.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Wrap>
  );
}

function WebDevService() {
  const plain = usePlainVersion();

  return (
    // scrollMarginTop 0: a link to this section stops with the scene exactly
    // at the top of the screen.
    <section id="features" className="relative scroll-mt-0">
      {plain ? <FeatureList /> : <Scene />}
    </section>
  );
}

export default WebDevService;
