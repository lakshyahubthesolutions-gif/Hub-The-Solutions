"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { EASE, Reveal } from "../../layouts/ui/Motion";
import { SectionHead, Wrap } from "../home/ui";
import { story } from "./data";

// "Our story": the photo stays in place on desktop while the text scrolls past it.
function Story() {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  // The photo is taller than its frame and slides inside it while scrolling.
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    // scrollMarginTop 0: the "Our story" button in the hero has to bring this
    // section right to the top of the screen, so it covers the hero video.
    <section id="story" className="relative py-20 lg:py-28 scroll-mt-0">
      <Wrap>
        <SectionHead
          index="01"
          eyebrow="Our story"
          parts={story.heading}
          description={story.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div ref={frameRef} className="lg:sticky lg:top-28">
              <m.div
                className="relative h-[340px] overflow-hidden rounded-xl sm:h-[460px] lg:h-[min(620px,calc(100svh-10rem))]"
                initial={{ clipPath: "inset(18% 12% 18% 12% round 12px)", opacity: 0 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.3, ease: EASE }}
              >
                <m.img
                  style={{ y: imageY }}
                  src={story.image}
                  alt="Our team working together on a project"
                  width={1100}
                  height={733}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-x-0 top-0 h-[114%] w-full object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-plum/55 via-plum/10 to-transparent" />
              </m.div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
                {story.title}
              </h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 text-lg leading-relaxed text-ink sm:text-xl">{story.lead}</p>
            </Reveal>
            {story.paragraphs.map((text) => (
              <Reveal key={text.slice(0, 24)}>
                <p className="mt-6 text-[17px] leading-[1.75] text-ink-soft">{text}</p>
              </Reveal>
            ))}
            <Reveal>
              <p className="mt-10 border-l-2 border-orchid pl-5 font-display text-xl leading-snug tracking-[-0.01em] text-plum sm:text-2xl">
                {story.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default Story;
