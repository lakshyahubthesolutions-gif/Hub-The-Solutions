"use client";

import { useRef, useState } from "react";
import {
  m,
  useInView,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import PillButton from "../../layouts/ui/PillButton";
import {
  Magnetic,
  SplitWords,
  usePauseOffscreen,
  useScrollRange,
  useVideoOnDemand,
} from "../../layouts/ui/Motion";
import { Eyebrow, Wrap } from "../home/ui";
import { routes } from "../home/data";
import { hero } from "./data";

/* The hero is a scroll scene, built the same way as the one on the home page:

   1. At the top: headline on the left, text and buttons on the right, and the
      about video as a wide window along the bottom of the screen.
   2. Scrolling: the headline drifts up slowly and fades, while the window
      opens until the video fills the screen. Its caption comes in while it
      is still opening.
   3. The moment the video fills the screen, the next section starts to slide
      up over it: there is no pause in between, every bit of scrolling moves
      something. The video itself only drifts up a little (SLOW_TRAVEL), so
      it is covered before it has scrolled away.

   Where the window starts is set with --hero-top / --hero-side / --hero-radius
   on the sticky wrapper below.

   Short screens (below the desktop layout): under 700px of height the intro
   text is left out, and under 520px (a phone held sideways) the label goes
   too and the window starts lower, so the headline and buttons always fit
   between the navbar and the window. */
const SLOW_TRAVEL = "-30vh";

function AboutHear() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const coverRef = useRef(null);
  const videoRef = useRef(null);

  // 0 at the top of the page, 1 when the video fills the screen
  const { scrollYProgress: progress } = useScroll({
    target: introRef,
    offset: ["start start", "end end"],
  });

  // 0 when the next section starts to rise from the bottom, 1 when it covers the screen
  const { scrollYProgress: cover } = useScroll({
    target: coverRef,
    offset: ["start end", "end end"],
  });

  /* 1. Headline: moves slower than the page and fades */
  const textY = useScrollRange(progress, [0, 0.7], ["0vh", "-16vh"]);
  const textOpacity = useScrollRange(progress, [0.05, 0.45], [1, 0]);
  const blobScale = useTransform(progress, [0, 1], [1, 1.4]);

  /* 2. Video window: `closed` goes 1 -> 0 while it opens. The clip-path insets
        are multiplied by it, so at 0 the video covers the whole screen.
        It opens evenly over the whole of step 2 and is fully open exactly
        when step 3 starts, so the scroll never has a moment where nothing moves. */
  const closed = useTransform(progress, [0, 1], [1, 0]);
  const clipPath = useMotionTemplate`inset(calc(${closed} * var(--hero-top)) calc(${closed} * var(--hero-side)) 0px calc(${closed} * var(--hero-side)) round calc(${closed} * var(--hero-radius)) calc(${closed} * var(--hero-radius)) 0px 0px)`;
  const mediaScale = useTransform(closed, [1, 0], [1.25, 1]);
  // The bright part of the video is at the top of its picture. While the
  // window is still small the video sits lower, so that part shows inside it.
  const videoY = useTransform(closed, [1, 0], ["42%", "0%"]);
  const peekOpacity = useScrollRange(progress, [0, 0.16], [1, 0]);

  /* Caption: it comes in while the window is still opening, so it can be
     read before the next section starts to cover it */
  const captionOpacity = useScrollRange(progress, [0.34, 0.62], [0, 1]);
  const captionY = useScrollRange(progress, [0.34, 0.74], [70, 0]);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(progress, "change", (value) => {
    const next = value > 0.4;
    setOpen((current) => (current === next ? current : next));
  });

  /* 3. Two speeds while the next section covers the video */
  const slowY = useTransform(cover, [0, 1], ["0vh", SLOW_TRAVEL]);
  const shade = useTransform(cover, [0, 1], [0, 0.45]);

  /* Nothing in the hero runs once it has scrolled away: the video is paused
     and the endless CSS animations are stopped (data-paused, see globals.css).
     The video file itself is only fetched once the visitor does something. */
  const onScreen = useInView(sectionRef, { margin: "150px 0px" });
  usePauseOffscreen(sectionRef);
  const videoShown = useVideoOnDemand(videoRef, onScreen);

  return (
    <section ref={sectionRef} id="top" className="relative h-[300svh]">
      {/* Invisible rulers the scroll animations are measured against:
          the first 200 = the hero scene (one screen of scrolling opens the
          video), the last 100 = the next section covering it. The two meet
          exactly: where the first ends, the second begins. */}
      <div ref={introRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[200svh]" />
      <div ref={coverRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]" />

      <div className="sticky top-0 h-[100svh] overflow-hidden [--hero-radius:12px] [--hero-side:1.25rem] [--hero-top:62%] sm:[--hero-side:2rem] lg:[--hero-side:2.5rem] lg:[--hero-top:60%] max-lg:[@media(max-height:520px)]:[--hero-top:80%]">
        {/* Background: drifting colour blobs */}
        <m.div aria-hidden style={{ scale: blobScale }} className="pointer-events-none absolute inset-0">
          <div
            className="blob animate-drift absolute -left-[20rem] -top-[16rem] h-[56rem] w-[56rem] [--blob:rgba(217,191,225,0.7)] [--drift-x:50px] [--drift-y:40px] [--drift-time:17s]"
          />
          <div
            className="blob animate-drift absolute -right-[24rem] top-[8%] h-[58rem] w-[58rem] [--blob:rgba(139,71,155,0.22)] [--drift-x:-60px] [--drift-y:-30px] [--drift-time:20s]"
          />
        </m.div>

        {/* ---------------------------------------------------- Headline */}
        <m.div
          style={{ y: textY, opacity: textOpacity }}
          className="absolute inset-x-0 top-0 flex h-[var(--hero-top)] flex-col justify-end pb-8 pt-24 lg:pb-12"
        >
          {/* The headline, text and buttons come in with CSS animations
              (animate-word-in / animate-rise-in), so they start at the first paint. */}
          <Wrap>
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <div className="animate-rise-in max-lg:[@media(max-height:520px)]:hidden">
                  <Eyebrow>About us</Eyebrow>
                </div>
                <SplitWords
                  as="h1"
                  css
                  delay={0.05}
                  stagger={0.07}
                  parts={hero.headline}
                  className="mt-5 font-display text-[clamp(2rem,min(10.5vw,6.2svh),3.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink lg:text-[clamp(2.6rem,min(6.2vw,10svh),5.8rem)]"
                />
              </div>

              <div className="lg:col-span-4 lg:pb-2">
                <p
                  className="animate-rise-in max-w-md text-base leading-relaxed text-ink-soft sm:text-lg max-lg:[@media(max-height:700px)]:hidden [--in-delay:0.15s]"
                >
                  {hero.lead}
                </p>
                <div
                  className="animate-rise-in mt-6 flex flex-wrap items-center gap-2 sm:gap-3 [--in-delay:0.3s]"
                >
                  {/* a little smaller on phones, so both fit side by side */}
                  <Magnetic>
                    <PillButton href="#story" className="max-sm:!pl-4 max-sm:!text-sm">
                      Our story
                    </PillButton>
                  </Magnetic>
                  {/* the second button is left out on the very narrowest phones (under 360px) */}
                  <Magnetic strength={0.2} className="max-[359px]:hidden">
                    <PillButton href={routes.contact} variant="ghost" className="max-sm:!pl-4 max-sm:!text-sm">
                      Start a project
                    </PillButton>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Wrap>
        </m.div>

        {/* ------------------------------------------------ Video window */}
        <m.div style={{ clipPath }} className="animate-panel-in absolute inset-0 z-20 bg-plum text-white">
          {/* The slow layer: a plum surface (all you see until the video is
              playing) with the about video on top. The video is tinted to the
              plum palette: grey + "screen" blending over the plum surface. */}
          <m.div aria-hidden style={{ y: slowY }} className="absolute inset-0 bg-plum">
            <div className="blob absolute -right-[21rem] -top-[15rem] h-[62rem] w-[62rem] [--blob:rgba(139,71,155,0.5)]" />
            <m.video
              ref={videoRef}
              style={{ scale: mediaScale, y: videoY }}
              loop
              muted
              playsInline
              preload="none"
              className={`absolute inset-0 h-full w-full object-cover mix-blend-screen grayscale transition-opacity duration-1000 ${
                videoShown ? "opacity-80" : "opacity-0"
              }`}
            >
              <source src={hero.video} type="video/mp4" />
            </m.video>
          </m.div>
          {/* darker towards the bottom, so the text on top stays readable */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/35 to-plum/10" />

          {/* What you see while the video is still a window */}
          <m.div
            style={{ opacity: peekOpacity }}
            className="absolute inset-x-0 bottom-0 flex h-[calc(100%-var(--hero-top))] flex-col items-center justify-center gap-3"
          >
            <span className="font-code text-[11px] uppercase tracking-[0.3em] text-white/75">
              Scroll to explore
            </span>
            <span
              className="animate-drift grid h-11 w-11 place-items-center rounded-lg border border-white/40 text-lg [--drift-y:8px] [--drift-time:1.6s]"
            >
              <FiArrowDown />
            </span>
          </m.div>

          {/* What you see once it fills the screen (inside the slow layer) */}
          <m.div style={{ y: slowY }} className="relative h-full">
            <m.div
              style={{ opacity: captionOpacity, y: captionY }}
              className="flex h-full items-end pb-16 lg:pb-24"
            >
              <Wrap>
                <Eyebrow tone="dark">{hero.captionLabel}</Eyebrow>
                <SplitWords
                  as="h2"
                  show={open}
                  parts={hero.caption}
                  className="mt-6 max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.045em]"
                />
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {hero.captionText}
                </p>
              </Wrap>
            </m.div>
          </m.div>

          {/* dims the video while the next section covers it */}
          <m.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />
        </m.div>
      </div>
    </section>
  );
}

export default AboutHear;
