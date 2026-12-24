"use client";

/* "What we do" - the six services from the home page (home/data.js), one
   full screen each: a photo on the left, the service on the right.

   The screens stand side by side in one long row. While you scroll down, the
   screen stays in place and the row slides to the left, so the services come
   in from the right one by one. The row starts to move with the first pixel
   of scrolling and stops with the last: there is no pause anywhere.

     picture   moves a little slower than its screen (depth)
     text      title, description and tags each trail a bit further behind and
               catch up as their screen arrives
     bottom    the counter rolls from 01 to 06 and the line fills up

   Phones: the photo is on top and the text below it, the rest is the same.

   No pinned scene when it cannot work (animations turned off in the system,
   or a phone held sideways): then the services are shown as a simple list. */

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import Link from "../../layouts/ui/IntentLink";
import PillButton, { ArrowSwap } from "../../layouts/ui/PillButton";
import { RevealGroup, RevealItem } from "../../layouts/ui/Motion";
import { SectionHead, Wrap } from "../home/ui";
import { routes, services } from "../home/data";
import { whatWeDo } from "./data";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";

/* ------------------------------------------------------------- Settings */

const COUNT = services.length;

// How much scrolling one service takes (set on the scene as --step).
const STEP = "[--step:75svh] lg:[--step:85svh]";

const two = (n) => String(n).padStart(2, "0");

// Address of a service photo at a given width (see `photos` in ./data.js).
const photo = (id, width) =>
  `https://images.unsplash.com/photo-${id}?q=70&w=${width}&auto=format&fit=crop`;

// Services without a page of their own lead to the contact page.
const linkLabel = (service) => (service.href === routes.contact ? "Talk to us" : "View service");

function Head() {
  return (
    <SectionHead
      index="05"
      eyebrow="What we do"
      parts={whatWeDo.heading}
      description={whatWeDo.description}
    />
  );
}

/* ------------------------------------------------------------ One screen */

function Screen({ service, index, pin, onShow }) {
  const Icon = service.icon;
  const id = whatWeDo.photos[index];

  // Where this screen is right now:
  //   -1 = one screen to the right (still coming)
  //    0 = filling the screen
  //    1 = one screen to the left (gone)
  const place = useTransform(pin, (value) => value * (COUNT - 1) - index);

  // The picture moves a little slower than its screen.
  const photoX = useTransform(place, [-1, 1], ["-11%", "11%"]);
  // The big number on it moves a little faster.
  const numberX = useTransform(place, [-1, 1], ["9vw", "-9vw"]);
  // Each block of text trails further behind than the one above it.
  const titleX = useTransform(place, [-1, 1], ["6vw", "-6vw"]);
  const textX = useTransform(place, [-1, 1], ["11vw", "-11vw"]);
  const moreX = useTransform(place, [-1, 1], ["16vw", "-16vw"]);

  return (
    <article className="relative flex h-full w-full shrink-0 flex-col lg:grid lg:grid-cols-2">
      {/* Photo */}
      <div className="relative h-[38%] shrink-0 overflow-hidden bg-plum lg:h-full">
        {id && (
          <m.img
            style={{ x: photoX }}
            src={photo(id, 1100)}
            srcSet={`${photo(id, 700)} 700w, ${photo(id, 1100)} 1100w`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-y-0 -left-[13%] h-full w-[126%] max-w-none object-cover"
          />
        )}
        {/* plum wash, so every photo fits the page's colours */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/30 to-plum/10" />
        <m.span
          aria-hidden
          style={{ x: numberX }}
          className="absolute bottom-[3%] left-[5%] font-display text-[clamp(4.5rem,min(15vw,30svh),15rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.75)]"
        >
          {two(index + 1)}
        </m.span>
      </div>

      {/* Service */}
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden px-6 pb-16 pt-6 sm:px-10 lg:px-[5vw] lg:pb-28 lg:pt-24">
        <m.div style={{ x: titleX }}>
          <div className="flex items-center gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-plum text-base text-white lg:h-12 lg:w-12 lg:text-xl">
              <Icon aria-hidden />
            </span>
            <span className="font-code text-[11px] font-semibold uppercase tracking-[0.22em] text-orchid">
              Service {two(index + 1)}
            </span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(2rem,min(4.6vw,8.5svh),4.4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink lg:mt-6">
            {service.title}
          </h3>
        </m.div>

        <m.p
          style={{ x: textX }}
          className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft lg:mt-5 lg:text-lg"
        >
          {service.description}
        </m.p>

        <m.div style={{ x: moreX }}>
          {/* left out on the lowest phones, where there is no room for it */}
          <ul className="mt-4 flex flex-wrap gap-2 lg:mt-6 max-lg:[@media(max-height:640px)]:hidden">
            {service.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-line bg-cloud px-3.5 py-1.5 font-code text-[11px] uppercase tracking-[0.12em] text-plum"
              >
                {tag}
              </li>
            ))}
          </ul>
          <PillButton href={service.href} variant="ghost" onFocus={onShow} className="mt-5 lg:mt-8">
            {linkLabel(service)}
          </PillButton>
        </m.div>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------- Scene */

function ServicesScene() {
  const trackRef = useRef(null);

  // 0 when the scene reaches the top of the screen, 1 when it lets go again
  const { scrollYProgress: pin } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  // The whole row: one screen width to the left per service.
  // (% of the row's own box, which is exactly one screen wide.)
  const rowX = useTransform(pin, [0, 1], ["0%", `-${(COUNT - 1) * 100}%`]);
  // Counter: a column of numbers that rolls up one line per service.
  const counterY = useTransform(pin, [0, 1], ["0em", `-${COUNT - 1}em`]);
  // Line: one sixth filled on the first service, full on the last.
  const lineScale = useTransform(pin, [0, 1], [1 / COUNT, 1]);

  // Keyboard: a link that gets the focus may be on a screen that is off to
  // the side. Scroll the page to the place where that screen is showing.
  const showScreen = (index) => (event) => {
    const track = trackRef.current;
    if (!track || !event.target.matches(":focus-visible")) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (distance * index) / (COUNT - 1), behavior: "instant" });
  };

  return (
    <section id="what-we-do" className="relative">
      <Wrap className="pb-12 pt-20 lg:pb-16 lg:pt-28">
        <Head />
      </Wrap>

      {/* The tall block is the scroll distance; the screen inside it stays put.
          overflow-clip (not hidden): nothing may scroll this box sideways. */}
      <div
        ref={trackRef}
        className={`relative ${STEP}`}
        style={{ height: `calc(100svh + var(--step) * ${COUNT - 1})` }}
      >
        <div className="sticky top-0 h-[100svh] overflow-clip bg-mist">
          <m.div style={{ x: rowX }} className="flex h-full w-full will-change-transform">
            {services.map((service, index) => (
              <Screen
                key={service.title}
                service={service}
                index={index}
                pin={pin}
                onShow={showScreen(index)}
              />
            ))}
          </m.div>

          {/* Stays in place while the screens move: counter + line */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-6 bottom-6 flex items-center gap-5 sm:inset-x-10 lg:bottom-10 lg:left-[calc(50%+5vw)] lg:right-[5vw]"
          >
            <div className="flex font-code text-xs leading-none text-plum">
              <span className="block h-[1em] overflow-hidden">
                <m.span style={{ y: counterY }} className="block">
                  {services.map((service, index) => (
                    <span key={service.title} className="block h-[1em]">
                      {two(index + 1)}
                    </span>
                  ))}
                </m.span>
              </span>
              <span className="text-ink-mute">&nbsp;/ {two(COUNT)}</span>
            </div>
            <div className="relative h-px flex-1 bg-plum/15">
              <m.div style={{ scaleX: lineScale }} className="absolute inset-0 origin-left bg-plum" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ Plain version: a list */

// A row fills with plum from the bottom while the mouse is over it.
function ServicesList() {
  return (
    <section id="what-we-do" className="relative py-20 lg:py-28">
      <Wrap>
        <Head />

        <RevealGroup className="mt-14 border-t border-line lg:mt-20">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <RevealItem key={service.title}>
                <Link href={service.href} className="group relative block overflow-hidden border-b border-line">
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-plum transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                  />
                  <div className="relative grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-3 gap-y-4 px-2 py-7 sm:px-5 lg:grid-cols-12 lg:gap-x-8 lg:px-8 lg:py-9">
                    <span className="font-code text-xs text-orchid transition-colors duration-500 group-hover:text-lilac lg:col-span-1">
                      {two(i + 1)}
                    </span>
                    <h3 className="flex items-center gap-4 font-display text-[clamp(1.5rem,3.2vw,2.9rem)] font-medium leading-none tracking-[-0.035em] text-ink transition-colors duration-500 group-hover:text-white lg:col-span-5">
                      <Icon
                        aria-hidden
                        className="hidden shrink-0 text-[0.55em] text-orchid transition-colors duration-500 group-hover:text-lilac sm:block"
                      />
                      {service.title}
                    </h3>
                    <span className="grid h-11 w-11 place-items-center rounded-lg border border-plum/25 text-lg text-plum transition-colors duration-500 group-hover:border-white group-hover:bg-white lg:order-last lg:col-span-1 lg:justify-self-end">
                      <ArrowSwap />
                    </span>
                    <p className="col-span-full text-[15px] leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-white/80 lg:col-span-5 lg:text-base">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Wrap>
    </section>
  );
}

function AboutServices() {
  // no scene when animations are off or the screen is too low (useMediaQuery.js)
  return usePlainVersion() ? <ServicesList /> : <ServicesScene />;
}

export default AboutServices;
