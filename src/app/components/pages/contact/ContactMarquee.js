"use client";

import { useRef } from "react";
import { VelocityMarquee, usePauseOffscreen } from "../../layouts/ui/Motion";
import { phrases } from "./data";

// The same phrases in a different order for the second row, so a phrase
// never sits right above itself.
const HALF = Math.ceil(phrases.length / 2);
const BOTTOM_ROW = [...phrases.slice(HALF), ...phrases.slice(0, HALF)];

// Small diamond between two phrases (the same marker as in the section labels).
function Diamond({ outlined = false }) {
  return (
    <span
      aria-hidden
      className={`h-[0.24em] w-[0.24em] shrink-0 rotate-45 ${
        outlined ? "border-[1.5px] border-orchid-soft" : "bg-orchid"
      }`}
    />
  );
}

// Two tickers with reasons to write to us, running in opposite directions.
// Both speed up while the page is being scrolled and turn around with the
// scroll direction.
function ContactMarquee() {
  const ref = useRef(null);
  usePauseOffscreen(ref);

  return (
    <section ref={ref} aria-label="Reasons to get in touch" className="relative overflow-hidden py-10 sm:py-16">
      <VelocityMarquee baseVelocity={-4}>
        {phrases.map((phrase) => (
          <span
            key={phrase}
            className="flex items-center font-display text-[clamp(1.9rem,5vw,4.4rem)] font-medium tracking-[-0.04em] text-ink"
          >
            <span className="px-5 sm:px-8">{phrase}</span>
            <Diamond />
          </span>
        ))}
      </VelocityMarquee>

      <div className="mt-4 sm:mt-6">
        <VelocityMarquee baseVelocity={4}>
          {BOTTOM_ROW.map((phrase) => (
            <span
              key={phrase}
              className="flex items-center font-display text-[clamp(1.9rem,5vw,4.4rem)] font-semibold uppercase tracking-[-0.03em]"
            >
              <span className="outlined px-5 sm:px-8">{phrase}</span>
              <Diamond outlined />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

export default ContactMarquee;
