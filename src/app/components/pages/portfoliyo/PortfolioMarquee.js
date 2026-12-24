"use client";

import { useRef } from "react";
import { VelocityMarquee, usePauseOffscreen } from "../../layouts/ui/Motion";
import { photoUrl, projects } from "./data";

// The kinds of work, split over the two rows.
const HALF = Math.ceil(projects.length / 2);
const TOP_ROW = projects.slice(0, HALF);
const BOTTOM_ROW = projects.slice(HALF);

// A small photo that sits between two words.
function PhotoPill({ project }) {
  return (
    <span className="relative h-[0.78em] w-[1.75em] shrink-0 overflow-hidden rounded-[0.1em] bg-petal">
      <img
        src={photoUrl(project.photo, 240)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-plum/15" />
    </span>
  );
}

// Two tickers with the kinds of work, running in opposite directions. Both
// speed up while the page is being scrolled and turn around with the scroll
// direction.
function PortfolioMarquee() {
  const ref = useRef(null);
  usePauseOffscreen(ref);

  return (
    <section ref={ref} aria-label="The kinds of work we do" className="relative overflow-hidden py-14 sm:py-20">
      <VelocityMarquee baseVelocity={-4}>
        {TOP_ROW.map((project) => (
          <span
            key={project.title}
            className="flex items-center font-display text-[clamp(1.9rem,5vw,4.4rem)] font-medium tracking-[-0.04em] text-ink"
          >
            <span className="px-5 sm:px-8">{project.category}</span>
            <PhotoPill project={project} />
          </span>
        ))}
      </VelocityMarquee>

      <div className="mt-4 sm:mt-6">
        <VelocityMarquee baseVelocity={4}>
          {BOTTOM_ROW.map((project) => (
            <span
              key={project.title}
              className="flex items-center font-display text-[clamp(1.9rem,5vw,4.4rem)] font-semibold uppercase tracking-[-0.03em]"
            >
              <span className="outlined px-5 sm:px-8">{project.category}</span>
              <PhotoPill project={project} />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

export default PortfolioMarquee;
