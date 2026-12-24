"use client";

import { useEffect, useRef, useState } from "react";
import Link from "../../layouts/ui/IntentLink";
import { m, useMotionValue, useScroll, useTransform } from "framer-motion";
import PillButton, { ArrowSwap } from "../../layouts/ui/PillButton";
import { Reveal, SplitWords } from "../../layouts/ui/Motion";
import { Eyebrow, headingClass } from "./ui";
import { projects, routes } from "./data";

// Side padding that keeps the first card aligned with the page container on
// wide screens.
const EDGE = "px-[max(1.25rem,calc((100vw-84rem)/2+2.5rem))]";

function ProjectCard({ project, index }) {
  return (
    <Link
      href={routes.portfolio}
      data-cursor="View"
      className="group relative block h-[46svh] max-h-[500px] min-h-[300px] w-[80vw] shrink-0 overflow-hidden rounded-xl bg-petal sm:w-[56vw] lg:w-[36vw]"
    >
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110"
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum via-plum/35 to-plum/5" />

      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-6">
        <span className="rounded-md bg-white/90 px-3.5 py-1.5 text-xs font-medium text-plum">
          {project.category}
        </span>
        <span className="font-code text-xs tracking-[0.18em] text-white/80">
          0{index + 1} / 0{projects.length}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
        <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
          {project.title}
        </h3>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white text-lg text-plum transition-transform duration-500 ease-out-expo group-hover:scale-110">
          <ArrowSwap />
        </span>
      </div>
    </Link>
  );
}

// Pinned section: while it is stuck to the screen, vertical scrolling moves
// the row of projects sideways.
function FeaturedWork() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  // How far the track has to travel = its full width minus one screen.
  const [distance, setDistance] = useState(0);
  const distanceValue = useMotionValue(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const next = Math.max(0, track.scrollWidth - window.innerWidth);
      distanceValue.set(next);
      setDistance(next);
    };

    // Measure once straight away. The observer below stays silent while the
    // section is still off screen (the browser skips it, see the sheet in
    // SitePage.js), and without the distance the section, and so the whole
    // page, would be too short until someone scrolls down to it.
    const firstMeasure = requestAnimationFrame(measure);

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(firstMeasure);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distanceValue]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform([scrollYProgress, distanceValue], ([p, d]) => -p * d);

  return (
    <section
      id="work"
      ref={sectionRef}
      // scroll-mt-0: a jump to this pinned scene has to land exactly at its top
      className="relative scroll-mt-0"
      // Extra height = horizontal distance, so 1px of scroll moves the row 1px.
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-20">
        <div className={`flex flex-wrap items-end justify-between gap-6 ${EDGE}`}>
          <div>
            <Reveal>
              <Eyebrow index="04">Selected work</Eyebrow>
            </Reveal>
            <SplitWords
              as="h2"
              parts={[
                ["Projects we are", ""],
                ["proud of", "text-orchid"],
              ]}
              className={`mt-5 ${headingClass}`}
            />
          </div>
          <Reveal delay={0.15} className="hidden sm:block">
            <PillButton href={routes.portfolio} variant="ghost">
              View all projects
            </PillButton>
          </Reveal>
        </div>

        <m.div
          ref={trackRef}
          style={{ x }}
          className={`mt-10 flex w-max gap-5 will-change-transform sm:gap-6 ${EDGE}`}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}

          {/* Last tile */}
          <Link
            href={routes.portfolio}
            className="group flex h-[46svh] max-h-[500px] min-h-[300px] w-[70vw] shrink-0 flex-col items-center justify-center gap-6 rounded-xl border border-dashed border-orchid-soft bg-cloud text-center transition-colors duration-500 hover:bg-petal sm:w-[40vw] lg:w-[26vw]"
          >
            <span className="grid h-20 w-20 place-items-center rounded-xl bg-plum text-3xl text-white transition-transform duration-700 ease-out-expo group-hover:scale-110">
              <ArrowSwap />
            </span>
            <span className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
              See the full
              <br />
              portfolio
            </span>
          </Link>
        </m.div>

        {/* Progress line */}
        <div className={`mt-10 ${EDGE}`}>
          <div className="h-px w-full bg-line">
            <m.div
              className="h-[3px] w-full origin-left -translate-y-px rounded-full bg-gradient-to-r from-plum to-orchid"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedWork;
