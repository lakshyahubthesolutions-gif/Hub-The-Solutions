"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Reveal, RevealGroup, RevealItem } from "../../layouts/ui/Motion";
import { SectionHead, Wrap } from "./ui";
import { reasons } from "./data";

export default function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <section id="why" className="relative py-20 lg:py-28">
      <Wrap>
        <SectionHead
          index="05"
          eyebrow="Why choose us"
          parts={[
            ["The agency that", ""],
            ["delivers results", "text-orchid"],
          ]}
          description="We combine technical excellence with creative thinking to build products your users love and businesses trust."
        />

        {/* Desktop: hover (or focus) a card to expand it */}
        <Reveal className="mt-20 hidden w-full gap-3 md:flex" y={60}>
          {reasons.map((item, index) => {
            const isActive = active === index;
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.title}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                aria-pressed={isActive}
                // the open card takes most of the row; the width change is the slow, springy part
                className={`relative h-[440px] overflow-hidden rounded-xl border text-left outline-none transition-[flex,background-color,border-color] duration-[700ms,500ms,500ms] ease-[var(--ease-out-expo),ease,ease] focus-visible:ring-4 focus-visible:ring-orchid/30 ${
                  isActive ? "flex-[3.4_1_0%] border-plum bg-plum" : "flex-[0.8_1_0%] border-line bg-cloud hover:bg-petal"
                }`}
              >
                {/* Glow */}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orchid blur-3xl transition-opacity duration-700 ${
                    isActive ? "opacity-70" : "opacity-0"
                  }`}
                />

                {/* Expanded content */}
                {/* delay-250: wait for the card to open before the text fades in */}
                <span
                  className={`absolute inset-0 flex min-w-[300px] flex-col justify-between p-8 transition-[opacity,translate] duration-[400ms,600ms] ease-[ease,var(--ease-out-expo)] ${
                    isActive ? "delay-250" : "pointer-events-none translate-y-4 opacity-0"
                  }`}
                >
                  <span className="block">
                    <span className="grid h-14 w-14 place-items-center rounded-xl bg-white/15 text-2xl text-white">
                      <Icon />
                    </span>
                    <span className="mt-8 block font-display text-3xl font-medium leading-tight tracking-[-0.03em] text-white lg:text-4xl">
                      {item.title}
                    </span>
                    <span className="mt-4 block max-w-sm text-base leading-relaxed text-white/75">
                      {item.description}
                    </span>
                  </span>

                  <span className="flex items-center justify-between">
                    <span className="font-code text-xs tracking-[0.25em] text-white/60">0{index + 1}</span>
                    <span className="grid h-12 w-12 place-items-center rounded-lg bg-white text-lg text-plum">
                      <FiArrowUpRight />
                    </span>
                  </span>
                </span>

                {/* Collapsed content */}
                <span
                  className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity duration-250 ease-[ease] ${
                    isActive ? "opacity-0" : "delay-200"
                  }`}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-lg border border-line bg-mist text-xl text-orchid">
                    <Icon />
                  </span>
                  <span className="rotate-180 whitespace-nowrap font-display text-base font-medium tracking-[0.02em] text-ink [writing-mode:vertical-rl]">
                    {item.title}
                  </span>
                  <span className="font-code text-[11px] tracking-[0.2em] text-ink-mute">0{index + 1}</span>
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Mobile: stacked cards */}
        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.title}>
                <div className="flex h-full flex-col rounded-xl border border-line bg-cloud p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-petal text-xl text-plum">
                      <Icon />
                    </span>
                    <span className="font-code text-xs tracking-[0.2em] text-ink-mute">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Wrap>
    </section>
  );
}
