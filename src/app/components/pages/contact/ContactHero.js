"use client";

/* Contact hero: the headline over a chat that writes itself.

   The hero stays in place while you scroll and two things happen, one
   straight after the other with no pause in between:

     1. the chat takes over the screen: it rises from under the headline to
        the top, and its messages pop in one after another, the visitor's on
        the left and ours on the right. Three dots ("typing") show just
        before each message. The headline moves up more slowly and fades.
        The last message is a button that jumps to the form.
     2. the next section (the form) slides up over the hero, faster than the
        hero itself moves (two speeds), until it covers the whole screen.

   The chat moves from the first pixel of scrolling to the last one of step 1,
   so there is never a moment where nothing moves.

   Where the chat starts is set with --hero-top on the sticky box below: the
   headline gets the part of the screen above that line, the chat the rest.

   Short screens: the intro text is left out first, then the label and the
   "You / HTS" names, and the chat starts a little lower, so the headline and
   buttons always fit between the navbar and the chat.

   The plain version (animations turned off in the system, or a phone held
   sideways) skips step 1: the chat is simply shown, standing still. */

import { useRef } from "react";
import { m, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import PillButton from "../../layouts/ui/PillButton";
import { Magnetic, SplitWords, usePauseOffscreen } from "../../layouts/ui/Motion";
import { usePlainVersion } from "../../layouts/ui/useMediaQuery";
import { site } from "../../layouts/site";
import { Eyebrow } from "../home/ui";
import { chat, hero } from "./data";

// How far the hero itself moves while the next section covers it.
const SLOW_TRAVEL = "-30vh";

/* Timing of the chat, as parts of step 1 (0 = top of the page, 1 = the chat
   fills the screen). */
const FIRST_AT = 0.04; // the second message starts here (the first one is always there)
const LAST_DONE = 0.86; // the last message is fully in here
const POP = 0.16; // how long one message takes to pop in
const DOTS_LEAD = 0.08; // the "typing" dots show this long before their message

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

// Where on that scale a message starts to appear. -1 = there from the start.
const STEP = (LAST_DONE - POP - FIRST_AT) / Math.max(1, chat.length - 2);
const startOf = (index) => (index === 0 ? -1 : FIRST_AT + (index - 1) * STEP);

const bubbleClass =
  "rounded-xl px-[1.15em] py-[0.72em] font-display text-[clamp(1rem,2.4svh,1.25rem)] font-medium leading-[1.25] tracking-[-0.02em] lg:text-[clamp(1.1rem,3.3svh,2rem)]";

// One message of the chat. `mine` = written by the visitor (left side).
function Message({ item, index, intro, plain }) {
  const mine = item.from === "you";
  const start = startOf(index);

  // 0 = not there yet, 1 = fully in
  const on = useTransform(intro, (v) => (plain || start < 0 ? 1 : clamp01((v - start) / POP)));
  const x = useTransform(on, (v) => `${(mine ? -3 : 3) * (1 - v)}rem`);
  const y = useTransform(on, (v) => `${2 * (1 - v)}rem`);
  const scale = useTransform(on, (v) => 0.85 + 0.15 * v);
  // a message that is not there yet must not take clicks (the last one is a link)
  const events = useTransform(on, (v) => (v < 0.5 ? "none" : "auto"));

  // The dots fade in shortly before the message and give way to it.
  const dots = useTransform(intro, (v) => {
    if (plain || start < 0) return 0;
    const coming = clamp01((v - (start - DOTS_LEAD)) / 0.04);
    const gone = clamp01((v - start) / (POP * 0.4));
    return coming * (1 - gone);
  });

  const colours = mine
    ? "rounded-bl-sm border border-line bg-cloud text-ink shadow-[0_24px_50px_-30px_rgba(75,33,93,0.5)]"
    : "rounded-br-sm bg-plum text-white shadow-[0_24px_50px_-26px_rgba(75,33,93,0.75)]";

  return (
    <div className={`relative flex flex-col ${mine ? "items-start" : "items-end"}`}>
      <m.span
        aria-hidden
        style={{ opacity: dots }}
        className={`absolute top-[1.35rem] flex items-center gap-1.5 rounded-xl px-4 py-3 [@media(max-height:640px)]:top-0 ${
          mine ? "left-0 border border-line bg-cloud" : "right-0 bg-plum"
        }`}
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className={`animate-glow h-1.5 w-1.5 rounded-full [--drift-time:1.1s] ${mine ? "bg-ink-soft" : "bg-white"}`}
            style={{ "--drift-delay": `${dot * 0.18}s` }}
          />
        ))}
      </m.span>

      <m.div
        style={{ opacity: on, x, y, scale, pointerEvents: events }}
        className={`max-w-[88%] will-change-transform lg:max-w-[78%] ${
          mine ? "origin-bottom-left" : "origin-bottom-right"
        }`}
      >
        <span
          className={`mb-1.5 block font-code text-[10px] uppercase tracking-[0.2em] text-ink-mute [@media(max-height:640px)]:hidden ${
            mine ? "" : "text-right"
          }`}
        >
          {mine ? "You" : "HTS"}
        </span>

        {item.link ? (
          <a
            href="#message"
            className={`group flex items-center gap-[0.7em] transition-colors duration-500 hover:bg-orchid ${bubbleClass} ${colours}`}
          >
            {item.text}
            <span
              className="animate-drift grid h-[1.9em] w-[1.9em] shrink-0 place-items-center rounded-md bg-white/15 text-[0.8em] [--drift-y:5px] [--drift-time:1.6s]"
            >
              <FiArrowDown />
            </span>
          </a>
        ) : (
          <p className={`${bubbleClass} ${colours}`}>{item.text}</p>
        )}
      </m.div>
    </div>
  );
}

function ContactHero() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const coverRef = useRef(null);
  const plain = usePlainVersion();

  // 1. the chat takes over   2. the next section covers the hero
  const { scrollYProgress: intro } = useScroll({ target: introRef, offset: ["start start", "end end"] });
  const { scrollYProgress: cover } = useScroll({ target: coverRef, offset: ["start end", "end end"] });

  /* Every value below is worked out from the scroll position. In the plain
     version they simply stay at their resting value. */

  /* 1. Headline: moves slower than the page and fades. Once it is gone its
        buttons must not be clickable through the chat. */
  const textY = useTransform(intro, (v) => (plain ? "0vh" : `${-14 * clamp01(v / 0.8)}vh`));
  const textOpacity = useTransform(intro, (v) => (plain ? 1 : 1 - clamp01((v - 0.02) / 0.3)));
  const textEvents = useTransform(textOpacity, (v) => (v < 0.3 ? "none" : "auto"));
  const hintOpacity = useTransform(intro, (v) => (plain ? 0 : 1 - clamp01(v / 0.1)));

  /* 1. Chat: rises from under the headline to the top of the screen */
  const rise = useTransform(intro, (v) => (plain ? 0 : v));
  const chatMove = useMotionTemplate`translateY(calc(${rise} * var(--chat-rise)))`;

  /* 2. Two speeds while the next section covers the hero */
  const slowY = useTransform(cover, [0, 1], ["0vh", SLOW_TRAVEL]);
  const shade = useTransform(cover, [0, 1], [0, 0.45]);

  // The drifting glows and the typing dots stop once the hero has scrolled away.
  usePauseOffscreen(sectionRef);

  return (
    <section ref={sectionRef} id="top" className={`relative ${plain ? "h-[200svh]" : "h-[300svh]"}`}>
      {/* Invisible rulers the scroll animations are measured against: step 1
          is one screen of scrolling, step 2 the last one. They meet exactly:
          where the first ends, the second begins. */}
      <div ref={introRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[200svh]" />
      <div ref={coverRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]" />

      {/* --chat-rise: how far the chat travels up, so that it ends just under
          the navbar. */}
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-mist [--chat-rise:calc(max(5.5rem,13svh)_-_var(--hero-top))] [--hero-top:62svh] lg:[--hero-top:60svh] lg:[@media(max-height:660px)]:[--hero-top:64svh] max-lg:[@media(max-height:520px)]:[--hero-top:70svh]">
        <m.div style={{ y: slowY }} className="absolute inset-0">
          {/* Decoration: gradient blobs (no blur filter) drifting as CSS animations */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="blob animate-drift absolute -left-[18rem] -top-[16rem] h-[48rem] w-[48rem] [--blob:rgba(217,191,225,0.7)] [--drift-x:50px] [--drift-y:40px] [--drift-time:17s]"
            />
            <div
              className="blob animate-drift absolute -right-[20rem] top-[18%] h-[50rem] w-[50rem] [--blob:rgba(139,71,155,0.2)] [--drift-x:-60px] [--drift-y:-30px] [--drift-time:20s]"
            />
          </div>

          {/* ---------------------------------------------------- Headline
              It comes in with CSS animations (animate-word-in / animate-rise-in),
              so it starts at the first paint. */}
          <m.div
            style={{ y: textY, opacity: textOpacity, pointerEvents: textEvents }}
            className="absolute inset-x-0 top-0 flex h-[var(--hero-top)] flex-col items-center justify-end px-5 pb-8 pt-24 text-center sm:px-8 lg:pb-10"
          >
            <div className="animate-rise-in max-lg:[@media(max-height:600px)]:hidden">
              <Eyebrow>{hero.label}</Eyebrow>
            </div>
            <SplitWords
              as="h1"
              css
              delay={0.05}
              stagger={0.07}
              parts={hero.headline}
              className="mt-4 max-w-[9.2em] font-display text-[clamp(1.9rem,min(9vw,6.2svh),3.4rem)] font-medium leading-[1] tracking-[-0.045em] text-ink max-lg:[@media(max-height:520px)]:max-w-none lg:mt-5 lg:text-[clamp(2.6rem,min(6.2vw,9.5svh),5.8rem)]"
            />
            <p
              className="animate-rise-in mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg max-lg:[@media(max-height:700px)]:hidden lg:[@media(max-height:660px)]:hidden [--in-delay:0.15s]"
            >
              {hero.lead}
            </p>
            <div
              className="animate-rise-in mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 [--in-delay:0.3s]"
            >
              {/* a little smaller on phones, so both fit side by side */}
              <Magnetic>
                <PillButton href="#message" className="max-sm:!pl-4 max-sm:!text-sm">
                  Send a message
                </PillButton>
              </Magnetic>
              {/* the second button is left out on the very narrowest phones (under 360px) */}
              <Magnetic strength={0.2} className="max-[359px]:hidden">
                <PillButton href={site.phoneHref} variant="ghost" className="max-sm:!pl-4 max-sm:!text-sm">
                  Call us
                </PillButton>
              </Magnetic>
            </div>
          </m.div>

          {/* -------------------------------------------------------- Chat
              The outer box plays the entrance, the inner one follows the
              scroll: a CSS animation and a scroll transform cannot share one
              element. */}
          <div
            className="animate-rise-in pointer-events-none absolute inset-x-0 top-[var(--hero-top)] [--in-delay:0.35s]"
          >
            <m.div
              style={{ transform: chatMove }}
              className="mx-auto flex w-full max-w-5xl flex-col gap-[2.2svh] px-5 will-change-transform sm:px-8 lg:gap-[3svh]"
            >
              {chat.map((item, index) => (
                <Message key={item.text} item={item} index={index} intro={intro} plain={plain} />
              ))}
            </m.div>
          </div>

          {/* Scroll hint: gone as soon as the page moves */}
          <m.div
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-[3.5svh] flex flex-col items-center gap-2 [@media(max-height:640px)]:hidden"
          >
            <span className="font-code text-[11px] uppercase tracking-[0.3em] text-ink-mute">
              Scroll to read on
            </span>
            <span
              className="animate-drift grid h-10 w-10 place-items-center rounded-lg border border-plum/25 text-plum [--drift-y:8px] [--drift-time:1.6s]"
            >
              <FiArrowDown />
            </span>
          </m.div>
        </m.div>

        {/* The hero darkens a little while it is being covered */}
        <m.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />
      </div>
    </section>
  );
}

export default ContactHero;
