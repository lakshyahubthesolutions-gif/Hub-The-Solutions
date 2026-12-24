"use client";

import { useRef } from "react";
import { VelocityMarquee, usePauseOffscreen } from "../../layouts/ui/Motion";
import { marqueeWords } from "./data";

function Spark({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`animate-spin-slow shrink-0 ${className}`} fill="currentColor">
      <path d="M12 0C12.6 6.2 17.8 11.4 24 12C17.8 12.6 12.6 17.8 12 24C11.4 17.8 6.2 12.6 0 12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}

// Two tickers running in opposite directions. Both speed up with the scroll.
function MarqueeBand() {
  const ref = useRef(null);
  usePauseOffscreen(ref); // the spinning sparks stop while off screen

  return (
    <section ref={ref} aria-label="Our services" className="relative py-10 sm:py-14">
      <div className="-mx-6 -rotate-2 bg-plum py-4 text-white shadow-[0_30px_60px_-30px_rgba(75,33,93,0.6)] sm:py-5">
        <VelocityMarquee baseVelocity={-5}>
          {marqueeWords.map((word) => (
            <span
              key={word}
              className="flex items-center font-display text-[clamp(1.5rem,3.4vw,2.9rem)] font-medium tracking-[-0.03em]"
            >
              <span className="px-6 sm:px-9">{word}</span>
              <Spark className="h-5 w-5 text-orchid-soft sm:h-7 sm:w-7" />
            </span>
          ))}
        </VelocityMarquee>
      </div>

      <div className="mt-7 rotate-1 sm:mt-9">
        <VelocityMarquee baseVelocity={5}>
          {["Design", "Develop", "Deploy", "Support"].map((word) => (
            <span
              key={word}
              className="flex items-center font-display text-[clamp(1.5rem,3.4vw,2.9rem)] font-semibold uppercase tracking-[-0.02em]"
            >
              <span className="outlined px-6 sm:px-9">{word}</span>
              <Spark className="h-5 w-5 text-lilac sm:h-7 sm:w-7" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

export default MarqueeBand;
