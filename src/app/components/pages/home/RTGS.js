"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { HiOutlineMail } from "react-icons/hi";
import { BsTelephone } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import PillButton from "../../layouts/ui/PillButton";
import { Magnetic, Reveal, RevealGroup, RevealItem, SplitWords, usePauseOffscreen } from "../../layouts/ui/Motion";
import { Eyebrow } from "./ui";
import { routes } from "./data";
import { site } from "../../layouts/site";

const contacts = [
  { icon: HiOutlineMail, title: site.email, note: "Send us an email anytime", href: `mailto:${site.email}` },
  { icon: BsTelephone, title: site.phone, note: "Available Mon - Fri", href: site.phoneHref },
  { icon: CiLocationOn, title: "Worldwide", note: "Working across time zones" },
];

// "Ready to get started" panel. It grows to full width as it scrolls in.
// The second button opens the portfolio page; a page can give it another
// text and target (the portfolio page itself does, see portfoliyo/page.js).
function RTGS({ secondLabel = "View our work", secondHref = routes.portfolio }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-40, 0]);
  usePauseOffscreen(ref); // the drifting blobs and the ring stop while off screen

  return (
    <section ref={ref} className="relative px-3 py-10 sm:px-5 lg:py-16">
      <m.div
        style={{ scale }}
        className="relative mx-auto max-w-[96rem] overflow-hidden rounded-xl bg-plum px-6 py-16 text-white sm:px-12 lg:px-20 lg:py-24"
      >
        {/* Decoration */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {/* gradient blobs (no blur filter) drifting as CSS animations */}
          <div
            className="blob animate-drift absolute -right-[19.75rem] -top-[19.75rem] h-[57.5rem] w-[57.5rem] [--blob:rgba(139,71,155,0.6)] [--drift-x:-60px] [--drift-y:50px] [--drift-time:14s]"
          />
          <div
            className="blob animate-drift absolute -bottom-[22.5rem] left-[calc(25%-12.5rem)] h-[49rem] w-[49rem] [--blob:rgba(185,138,198,0.3)] [--drift-x:80px] [--drift-y:0px] [--drift-time:18s]"
          />
          <m.div
            style={{ rotate: ringRotate }}
            className="absolute -right-40 top-1/2 hidden h-[36rem] w-[36rem] -translate-y-1/2 lg:block"
          >
            <div className="animate-spin-slow h-full w-full rounded-full border border-dashed border-white/25 [--spin-time:50s]" />
            <div className="absolute inset-16 rounded-full border border-white/15" />
            <div className="absolute inset-36 rounded-full border border-white/10" />
          </m.div>
        </div>

        <div className="relative max-w-4xl">
          <Reveal>
            <Eyebrow tone="dark">Ready to get started</Eyebrow>
          </Reveal>

          <SplitWords
            as="h2"
            parts={[
              ["Let's build something", ""],
              ["amazing together", "text-lilac"],
            ]}
            className="mt-7 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.045em]"
          />

          <Reveal delay={0.15}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
              Have a project in mind? Let&apos;s turn your idea into powerful
              digital experiences that drive real results.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="mt-10 flex flex-wrap gap-4">
            <Magnetic>
              <PillButton href={routes.contact} variant="light" className="!py-2.5 !pl-7 !text-base">
                Start a project
              </PillButton>
            </Magnetic>
            <Magnetic strength={0.2}>
              <PillButton href={secondHref} variant="ghostLight" className="!py-2.5 !pl-7 !text-base">
                {secondLabel}
              </PillButton>
            </Magnetic>
          </Reveal>
        </div>

        {/* Contact bar */}
        <RevealGroup className="relative mt-16 grid grid-cols-1 gap-6 border-t border-white/15 pt-10 md:grid-cols-3 lg:mt-24">
          {contacts.map(({ icon: Icon, title, note, href }) => {
            const Tag = href ? "a" : "div";
            return (
              <RevealItem key={title}>
                <Tag href={href} className="group flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-white/20 text-2xl transition-colors duration-500 group-hover:bg-white group-hover:text-plum">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{title}</span>
                    <span className="block text-sm text-white/65">{note}</span>
                  </span>
                </Tag>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </m.div>
    </section>
  );
}

export default RTGS;
