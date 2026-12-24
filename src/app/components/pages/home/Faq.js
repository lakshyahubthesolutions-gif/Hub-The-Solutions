"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import PillButton from "../../layouts/ui/PillButton";
import { EASE, Reveal, RevealGroup, RevealItem, SplitWords } from "../../layouts/ui/Motion";
import { Eyebrow, Wrap, headingClass } from "./ui";
import { faqs, routes } from "./data";

function FaqItem({ item, index, open, onToggle }) {
  const id = `faq-panel-${index}`;

  return (
    <div
      className={`rounded-xl border transition-colors duration-500 ${
        open ? "border-orchid-soft bg-cloud" : "border-line bg-cloud/60 hover:bg-cloud"
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center gap-5 p-5 text-left sm:p-7"
        >
          <span className="font-code text-xs tracking-[0.18em] text-ink-mute">0{index + 1}</span>
          <span className="flex-1 font-display text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
            {item.q}
          </span>
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-lg transition-all duration-500 ease-out-expo ${
              open ? "rotate-[135deg] bg-plum text-white" : "bg-petal text-plum"
            }`}
          >
            <FiPlus />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="px-5 pb-6 leading-relaxed text-ink-soft sm:pb-8 sm:pl-[4.6rem] sm:pr-20">
              {item.a}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-20 lg:py-28">
      <Wrap>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column stays in view while the questions scroll */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow index="08">FAQ</Eyebrow>
              </Reveal>
              <SplitWords
                as="h2"
                parts={[
                  ["Questions,", ""],
                  ["answered", "text-orchid"],
                ]}
                className={`mt-6 ${headingClass}`}
              />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
                  Can&apos;t find what you are looking for? Tell us about your
                  project and we will reply within 24 hours.
                </p>
                <PillButton href={routes.contact} className="mt-8">
                  Ask us anything
                </PillButton>
              </Reveal>
            </div>
          </div>

          <RevealGroup className="space-y-3 lg:col-span-8" stagger={0.07}>
            {faqs.map((item, index) => (
              <RevealItem key={item.q}>
                <FaqItem
                  item={item}
                  index={index}
                  open={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Wrap>
    </section>
  );
}

export default Faq;
