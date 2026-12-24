"use client";

/* "Reach us directly": email, phone, WhatsApp and the map as four big rows.

   Scroll effects, all tied to the scroll position (scrolling back up plays
   them in reverse):
     - the line above each row draws itself across the page;
     - the rows slide in from the left and the right in turn.

   Mouse: a row fills with plum from the bottom while the mouse is over it.

   The plain version (animations turned off in the system) shows the same
   rows standing still. */

import { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowSwap } from "../../layouts/ui/PillButton";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";
import { SectionHead, Wrap } from "../home/ui";
import { channels, ways } from "./data";

// a soft spring, so a row glides instead of following the wheel rigidly
const SPRING = { stiffness: 120, damping: 26, mass: 0.5 };
const SLIDE = 9; // how far to the side a row starts (percent of the screen width)

function Way({ item, index, plain }) {
  const ref = useRef(null);
  const Icon = item.icon;
  const fromLeft = index % 2 === 0;

  // 0 -> 1 while the row comes up from the bottom edge to 60% of the screen
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.6"] });
  const arrive = useSpring(scrollYProgress, SPRING);

  const line = useTransform(arrive, (v) => (plain ? 1 : v));
  const x = useTransform(arrive, (v) => (plain ? "0vw" : `${(fromLeft ? -SLIDE : SLIDE) * (1 - v)}vw`));
  const opacity = useTransform(arrive, (v) => (plain ? 1 : Math.min(1, v * 1.8)));

  const linkProps = item.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    // the <li> keeps its place in the layout (it is what gets measured)
    <li ref={ref} className="relative">
      <m.span
        aria-hidden
        style={{ scaleX: line }}
        className={`absolute inset-x-0 top-0 h-px bg-plum/25 ${fromLeft ? "origin-left" : "origin-right"}`}
      />

      <m.div style={{ x, opacity }} className="will-change-transform">
        <a
          href={item.href}
          data-cursor={item.cursor}
          {...linkProps}
          className="group relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 overflow-hidden px-2 py-7 sm:gap-x-6 sm:px-6 lg:grid-cols-[3.5rem_minmax(0,1fr)_auto_auto] lg:gap-x-10 lg:py-10"
        >
          {/* plum wipe that rises from the bottom while the mouse is over the row */}
          <span
            aria-hidden
            className="absolute inset-0 translate-y-[101%] bg-plum transition-transform duration-700 ease-out-expo group-hover:translate-y-0"
          />

          <span className="relative col-start-1 row-start-1 font-code text-xs tracking-[0.18em] text-orchid transition-colors duration-500 group-hover:text-lilac">
            0{index + 1}
          </span>

          <span className="relative col-start-2 row-start-1 font-display text-[clamp(1.9rem,5vw,4.2rem)] font-medium leading-none tracking-[-0.04em] text-ink transition-colors duration-500 group-hover:text-white">
            {item.label}
          </span>

          {/* under the label on phones (full width, so the email fits on one
              line), to its right on desktop */}
          <span className="relative col-span-2 col-start-2 row-start-2 min-w-0 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:text-right">
            <span className="block break-words text-base font-medium text-ink transition-colors duration-500 group-hover:text-white sm:text-lg">
              {item.value}
            </span>
            <span className="block text-sm text-ink-soft transition-colors duration-500 group-hover:text-white/70">
              {item.note}
            </span>
          </span>

          <span className="relative col-start-3 row-start-1 grid h-12 w-12 place-items-center rounded-lg border border-plum/20 text-xl text-plum transition-colors duration-500 group-hover:border-white group-hover:bg-white lg:col-start-4 lg:h-14 lg:w-14">
            {/* the icon gives way to an arrow while the mouse is over the row */}
            <Icon className="transition-all duration-500 ease-out-expo group-hover:scale-0 group-hover:opacity-0" />
            <span className="absolute inset-0 grid scale-0 place-items-center opacity-0 transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
              <ArrowSwap />
            </span>
          </span>
        </a>
      </m.div>
    </li>
  );
}

function ContactWays() {
  const plain = usePlainVersion();

  return (
    <section id="reach" className="relative py-16 lg:py-24">
      <Wrap>
        <SectionHead index="02" eyebrow="Reach us directly" parts={ways.heading} description={ways.description} />

        <ul className="mt-12 border-b border-plum/25 lg:mt-16">
          {channels.map((item, index) => (
            <Way key={item.label} item={item} index={index} plain={plain} />
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

export default ContactWays;
