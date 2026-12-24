"use client";

/* The map.

   Scroll effects, tied to the scroll position:
     - the map "opens" as it comes into view: it starts cut in on all sides
       and zoomed in, and settles to its full size;
     - the card with the address drifts over the map for as long as the map
       is on screen.

   The map is locked at first: the mouse wheel (or a finger) over it scrolls
   the page as usual instead of getting caught by the map. A click unlocks it,
   so it can be dragged and zoomed; it locks again when the mouse leaves it or
   when it scrolls off the screen.

   The map is shown in the page's colours (grey with a plum wash) and switches
   to Google's own colours once it is unlocked.

   The plain version (animations turned off in the system) shows the map
   standing still. */

import { useEffect, useRef, useState } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { FiMapPin, FiMove } from "react-icons/fi";
import PillButton from "../../layouts/ui/PillButton";
import { usePauseOffscreen } from "../../layouts/ui/Motion";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";
import { site } from "../../layouts/site";
import { SectionHead, Wrap } from "../home/ui";
import { map } from "./data";

function ContactMap() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const plain = usePlainVersion();
  const [unlocked, setUnlocked] = useState(false);

  usePauseOffscreen(sectionRef); // the pulsing pin stops while off screen

  // Lock the map again once it has scrolled off the screen.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setUnlocked(false);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // 0 -> 1 while the map comes up from the bottom edge towards the top of the screen
  const { scrollYProgress: arrive } = useScroll({ target: frameRef, offset: ["start end", "start 0.2"] });
  // 0 -> 1 over the whole time the map is on screen
  const { scrollYProgress: pass } = useScroll({ target: frameRef, offset: ["start end", "end start"] });

  // In the plain version these stay at their resting value.
  const cut = useTransform(arrive, (v) => (plain ? 0 : 12 * (1 - v)));
  const clipPath = useMotionTemplate`inset(${cut}% round 0.75rem)`;
  const zoom = useTransform(arrive, (v) => (plain ? 1 : 1.3 - 0.3 * v));
  const cardY = useTransform(pass, (v) => (plain ? "0px" : `${48 - 96 * v}px`));

  return (
    <section ref={sectionRef} id="map" className="relative pb-20 pt-10 lg:pb-28 lg:pt-16">
      <Wrap>
        <SectionHead index="03" eyebrow="Find us" parts={map.heading} description={map.description} />

        <div className="relative mt-12 lg:mt-16">
          <m.div
            ref={frameRef}
            style={{ clipPath }}
            onMouseLeave={() => setUnlocked(false)}
            className="relative h-[62svh] min-h-[24rem] overflow-hidden rounded-xl bg-petal lg:h-[76svh]"
          >
            <m.div style={{ scale: zoom }} className="absolute inset-0 will-change-transform">
              <iframe
                src={map.embed}
                title={`Map: where to find ${site.name}`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className={`h-full w-full border-0 transition-[filter] duration-700 ${
                  unlocked ? "" : "grayscale"
                }`}
              />
            </m.div>

            {/* plum wash over the grey map */}
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-0 bg-orchid/25 mix-blend-multiply transition-opacity duration-700 ${
                unlocked ? "opacity-0" : ""
              }`}
            />

            {/* Our own pin, on the spot the map is centred on. It goes when the
                map is unlocked: once the map is dragged it would point at
                the wrong place. */}
            <span
              aria-hidden
              className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full transition-opacity duration-500 ${
                unlocked ? "opacity-0" : ""
              }`}
            >
              <span className="relative grid h-14 w-14 place-items-center">
                <span className="animate-ripple absolute inset-0 rounded-xl bg-orchid" />
                <span className="relative grid h-14 w-14 place-items-center rounded-xl bg-plum text-2xl text-white shadow-[0_18px_36px_-14px_rgba(75,33,93,0.9)]">
                  <FiMapPin />
                </span>
              </span>
            </span>

            {/* The lock: a see-through button over the whole map */}
            {!unlocked && (
              <button
                type="button"
                onClick={() => setUnlocked(true)}
                data-cursor="Explore"
                className="group absolute inset-0 z-10 flex cursor-pointer items-start justify-end p-4 sm:p-6"
              >
                <span className="flex items-center gap-2 rounded-lg bg-cloud/95 px-4 py-2.5 text-sm font-medium text-plum shadow-[0_18px_40px_-20px_rgba(75,33,93,0.7)] transition-colors duration-500 group-hover:bg-plum group-hover:text-white">
                  <FiMove />
                  Click to explore the map
                </span>
              </button>
            )}
          </m.div>

          {/* Address card: over the map on desktop, under it on phones */}
          <m.div
            style={{ y: cardY }}
            className="relative z-20 mt-5 will-change-transform max-lg:!transform-none lg:absolute lg:bottom-8 lg:left-8 lg:mt-0 lg:w-[23rem]"
          >
            <div className="rounded-xl border border-line bg-cloud p-6 shadow-[0_40px_80px_-40px_rgba(75,33,93,0.6)] sm:p-7">
              <span className="font-code text-xs uppercase tracking-[0.18em] text-orchid">{map.cardLabel}</span>
              <p className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-ink">
                {site.location}
              </p>
              <p className="mt-2 text-ink-soft">{map.cardNote}</p>
              <PillButton href={map.link} target="_blank" rel="noopener noreferrer" className="mt-6">
                {map.button}
              </PillButton>
            </div>
          </m.div>
        </div>
      </Wrap>
    </section>
  );
}

export default ContactMap;
