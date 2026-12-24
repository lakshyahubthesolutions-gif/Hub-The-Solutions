"use client";

/* The other projects, in two columns.

   Scroll effects:
     - the two columns move at different speeds: the right one starts lower
       and overtakes the left one while you scroll (desktop only, on phones
       there is one column);
     - every photo "opens" as it comes into view (it starts cut in on all
       sides) and keeps drifting inside its frame for as long as it is on
       screen.

   The plain version (animations turned off in the system) shows the same
   grid standing still. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../../layouts/ui/Motion";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../home/ui";
import { FEATURED_COUNT, more, photoUrl, projects } from "./data";

const REST = projects.slice(FEATURED_COUNT);
const two = (n) => String(n).padStart(2, "0");

function GridCard({ project, number, column, plain }) {
  const ref = useRef(null);
  // 0 -> 1 while the card comes up from the bottom edge to the middle of the screen
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });
  // 0 -> 1 over the whole time the card is on screen
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // In the plain version these stay at their resting value.
  const cut = useTransform(arrive, (v) => (plain ? 0 : 14 * (1 - v)));
  const clipPath = useMotionTemplate`inset(${cut}% round 0.75rem)`;
  const photoScale = useTransform(arrive, (v) => (plain ? 1 : 1.45 - 0.25 * v));
  const photoY = useTransform(pass, (v) => (plain ? "0%" : `${-8 + 16 * v}%`));

  return (
    <m.article
      ref={ref}
      style={{ transform: column }}
      className="group will-change-transform"
    >
      <m.div
        style={{ clipPath }}
        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-petal"
      >
        <m.img
          style={{ scale: photoScale, y: photoY }}
          src={photoUrl(project.photo, 900)}
          srcSet={`${photoUrl(project.photo, 600)} 600w, ${photoUrl(project.photo, 900)} 900w, ${photoUrl(project.photo, 1400)} 1400w`}
          sizes="(min-width: 1024px) 42vw, 92vw"
          alt={`${project.title}, a ${project.category} project`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* plum wash: it lifts when the mouse is over the card */}
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-plum/60 via-plum/15 to-transparent transition-opacity duration-700 group-hover:opacity-40"
        />
        <span
          aria-hidden
          className="absolute bottom-3 right-6 font-display text-[clamp(3rem,7vw,6rem)] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)]"
        >
          {number}
        </span>
      </m.div>

      <Reveal y={24} className="mt-5 flex items-start justify-between gap-4">
        <h3 className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.03em] text-ink">
          {project.title}
        </h3>
        <span className="mt-1 shrink-0 rounded-md border border-plum/20 px-3 py-1.5 font-code text-[11px] uppercase tracking-[0.16em] text-plum">
          {project.category}
        </span>
      </Reveal>
    </m.article>
  );
}

function PortfolioGrid() {
  const gridRef = useRef(null);
  const plain = usePlainVersion();

  // 1 -> -1 while the grid travels through the screen. --drift (set on the
  // grid below) turns it into a distance: 0 on phones, so nothing shifts there.
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start end", "end start"] });
  const shift = useTransform(scrollYProgress, (v) => (plain ? 0 : 1 - 2 * v));
  const leftColumn = useMotionTemplate`translateY(calc(${shift} * var(--drift) * -0.35))`;
  const rightColumn = useMotionTemplate`translateY(calc(${shift} * var(--drift)))`;

  return (
    <section id="more" className="relative pb-24 pt-10 lg:pb-44 lg:pt-16">
      <Wrap>
        <SectionHead index="02" eyebrow="More projects" parts={more.heading} description={more.description} />

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 [--drift:0px] lg:mt-20 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-20 lg:[--drift:5.5rem]"
        >
          {REST.map((project, index) => (
            // the right column sits a little lower than the left one
            <div key={project.title} className={index % 2 === 1 ? "lg:translate-y-24" : undefined}>
              <GridCard
                project={project}
                number={two(FEATURED_COUNT + index + 1)}
                column={index % 2 === 1 ? rightColumn : leftColumn}
                plain={plain}
              />
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export default PortfolioGrid;
