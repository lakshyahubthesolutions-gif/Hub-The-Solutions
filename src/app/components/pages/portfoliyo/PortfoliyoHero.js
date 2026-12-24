"use client";

/* Portfolio hero: the headline over a tilted "wall" of project photos.

   The hero stays in place while you scroll and two things happen, one
   straight after the other with no pause in between:

     1. the wall stands up: it starts small and tilted away like a table top,
        and while you scroll it turns to face you, grows and rises until it
        fills the screen. Its rows slide in opposite directions the whole
        time. The headline moves up more slowly and fades.
     2. the next section slides up over the hero, faster than the hero itself
        moves (two speeds), until it covers the whole screen.

   Where the wall starts is set with --hero-top on the sticky box below: the
   headline gets the part of the screen above that line, the wall the rest.

   Short screens: the intro text is left out first, then the label, and the
   wall starts a little lower, so the headline and buttons always fit between
   the navbar and the wall.

   The plain version (animations turned off in the system, or a phone held
   sideways) skips step 1: the wall is simply shown small and flat. */

import { useRef } from "react";
import { preconnect } from "react-dom";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import PillButton from "../../layouts/ui/PillButton";
import { Magnetic, SplitWords, usePauseOffscreen } from "../../layouts/ui/Motion";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";
import { site } from "../../layouts/site";
import { Eyebrow } from "../home/ui";
import { hero, photoUrl, projects } from "./data";

const PHOTO_SERVER = "https://images.unsplash.com";

// How far the hero itself moves while the next section covers it.
const SLOW_TRAVEL = "-30vh";

// The wall at the top of the page: half its full size and leaning back.
const START_SCALE = 0.5;
const START_TILT = 32; // degrees
const START_TURN = -6; // degrees

// Four rows, each with all the projects but starting at a different one, so
// the same photo never sits right above itself.
const ROWS = [0, 3, 6, 9].map((first) => [...projects.slice(first), ...projects.slice(0, first)]);
// Narrow screens need fewer photos per row to fill their width.
const TILES_ON_PHONES = 6;
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

function Tile({ project, wideOnly }) {
  return (
    <div
      className={`relative aspect-[4/3] w-[max(36svh,23vw)] shrink-0 overflow-hidden rounded-xl bg-petal ${
        wideOnly ? "max-lg:hidden" : ""
      }`}
    >
      {/* sizes: a little under the photo's largest size on screen, so phones
          fetch the small file. The photos are part of the first screen, so
          they load with normal priority. */}
      <img
        src={photoUrl(project.photo, 640)}
        srcSet={`${photoUrl(project.photo, 400)} 400w, ${photoUrl(project.photo, 640)} 640w`}
        sizes="(min-aspect-ratio: 8/5) 23vw, 27vh"
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* light plum wash, so every photo fits the page's colours */}
      <span className="absolute inset-0 bg-gradient-to-t from-plum/50 via-plum/15 to-transparent" />
    </div>
  );
}

// One row of the wall. Even rows slide to the left, odd rows to the right,
// from the first pixel of scrolling until the hero is covered.
function WallRow({ row, index, intro, cover, plain }) {
  const direction = index % 2 === 0 ? -1 : 1;
  const x = useTransform([intro, cover], ([a, b]) =>
    plain ? "0%" : `${direction * (-2.5 + a * 7 + b * 2)}%`
  );

  return (
    <m.div style={{ x }} className="flex gap-[1.2svh]">
      {row.map((project, i) => (
        <Tile key={project.title} project={project} wideOnly={i >= TILES_ON_PHONES} />
      ))}
    </m.div>
  );
}

function PortfoliyoHero() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const coverRef = useRef(null);
  const plain = usePlainVersion();

  // The photos come from another server: open the connection to it right
  // away, so they arrive sooner.
  preconnect(PHOTO_SERVER);

  // 1. the wall stands up   2. the next section covers the hero
  const { scrollYProgress: intro } = useScroll({ target: introRef, offset: ["start start", "end end"] });
  const { scrollYProgress: cover } = useScroll({ target: coverRef, offset: ["start end", "end end"] });

  /* Every value below is worked out from the scroll position. In the plain
     version they simply stay at their resting value. */

  /* 1. Headline: moves slower than the page and fades */
  const textY = useTransform(intro, (v) => (plain ? "0vh" : `${-14 * clamp01(v / 0.8)}vh`));
  const textOpacity = useTransform(intro, (v) => (plain ? 1 : 1 - clamp01((v - 0.04) / 0.46)));

  /* 1. Wall: from lying back to facing the screen. All of it runs from the
        first pixel of scrolling to the last one of this step, so there is
        never a moment where nothing moves. */
  const rise = useTransform(intro, (v) => (plain ? 0 : v));
  const tilt = useTransform(intro, (v) => (plain ? 0 : START_TILT * (1 - v)));
  const turn = useTransform(intro, (v) => (plain ? 0 : START_TURN * (1 - v)));
  const scale = useTransform(intro, (v) => (plain ? START_SCALE : START_SCALE + (1 - START_SCALE) * v));
  const wallMove = useMotionTemplate`translateY(calc(${rise} * var(--wall-rise))) rotateX(${tilt}deg) rotateZ(${turn}deg) scale(${scale})`;

  /* 2. Two speeds while the next section covers the hero */
  const slowY = useTransform(cover, [0, 1], ["0vh", SLOW_TRAVEL]);
  const shade = useTransform(cover, [0, 1], [0, 0.45]);

  // The drifting glows stop once the hero has scrolled away.
  usePauseOffscreen(sectionRef);

  return (
    <section ref={sectionRef} id="top" className={`relative ${plain ? "h-[200svh]" : "h-[300svh]"}`}>
      {/* Invisible rulers the scroll animations are measured against: step 1
          is one screen of scrolling, step 2 the last one. They meet exactly:
          where the first ends, the second begins. */}
      <div ref={introRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[200svh]" />
      <div ref={coverRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]" />

      {/* --wall-rise: how far the wall travels up, so that it ends just above
          the top edge of the screen. */}
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-mist [--hero-top:62svh] [--wall-rise:calc(-6svh_-_var(--hero-top))] lg:[--hero-top:60svh] lg:[@media(max-height:660px)]:[--hero-top:64svh] max-lg:[@media(max-height:520px)]:[--hero-top:70svh]">
        <m.div style={{ y: slowY }} className="absolute inset-0">
          {/* Decoration: gradient blobs (no blur filter) drifting as CSS animations */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="blob animate-drift absolute -left-[18rem] -top-[16rem] h-[48rem] w-[48rem] [--blob:rgba(185,138,198,0.4)] [--drift-x:50px] [--drift-y:40px] [--drift-time:17s]"
            />
            <div
              className="blob animate-drift absolute -right-[18rem] top-[2rem] h-[44rem] w-[44rem] [--blob:rgba(217,191,225,0.65)] [--drift-x:-60px] [--drift-y:-30px] [--drift-time:20s]"
            />
          </div>

          {/* ---------------------------------------------------- Headline
              It comes in with CSS animations (animate-word-in / animate-rise-in),
              so it starts at the first paint. */}
          <m.div
            style={{ y: textY, opacity: textOpacity }}
            className="absolute inset-x-0 top-0 flex h-[var(--hero-top)] flex-col items-center justify-end px-5 pb-8 pt-24 text-center sm:px-8 lg:pb-10"
          >
            <div className="animate-rise-in max-lg:[@media(max-height:600px)]:hidden">
              <Eyebrow>{hero.label}</Eyebrow>
            </div>
            <SplitWords
              as="h1"
              css
              delay={0.05}
              stagger={0.07}
              parts={hero.headline}
              className="mt-4 max-w-[9.2em] font-display max-lg:[@media(max-height:520px)]:max-w-none text-[clamp(1.9rem,min(9vw,6.2svh),3.4rem)] font-medium leading-[1] tracking-[-0.045em] text-ink lg:mt-5 lg:text-[clamp(2.6rem,min(6.2vw,9.5svh),5.8rem)]"
            />
            <p
              className="animate-rise-in mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg max-lg:[@media(max-height:700px)]:hidden lg:[@media(max-height:660px)]:hidden [--in-delay:0.15s]"
            >
              {hero.lead}
            </p>
            <div
              className="animate-rise-in mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 [--in-delay:0.3s]"
            >
              {/* a little smaller on phones, so both fit side by side */}
              <Magnetic>
                <PillButton href="#featured" className="max-sm:!pl-4 max-sm:!text-sm">
                  See the work
                </PillButton>
              </Magnetic>
              {/* the second button is left out on the very narrowest phones (under 360px) */}
              <Magnetic strength={0.2} className="max-[359px]:hidden">
                <PillButton
                  href={site.contactPage}
                  variant="ghost"
                  className="max-sm:!pl-4 max-sm:!text-sm"
                >
                  Start a project
                </PillButton>
              </Magnetic>
            </div>
          </m.div>

          {/* -------------------------------------------------------- Wall
              perspective is what makes the tilt look three-dimensional. */}
          <div
            aria-hidden
            className="animate-rise-in pointer-events-none absolute inset-x-0 bottom-0 top-[var(--hero-top)] [perspective:1200px] [--in-delay:0.35s]"
          >
            <m.div
              style={{ transform: wallMove }}
              className="absolute left-1/2 top-0 flex w-max origin-top -translate-x-1/2 flex-col gap-[1.2svh] will-change-transform"
            >
              {ROWS.map((row, index) => (
                <WallRow key={index} row={row} index={index} intro={intro} cover={cover} plain={plain} />
              ))}
            </m.div>
          </div>
        </m.div>

        {/* The hero darkens a little while it is being covered */}
        <m.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />
      </div>
    </section>
  );
}

export default PortfoliyoHero;
