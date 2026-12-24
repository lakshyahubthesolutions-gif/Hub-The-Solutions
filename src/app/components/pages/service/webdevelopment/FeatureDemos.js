"use client";

/* The four moving pictures of the "Smart digital solutions" scene
   (WebDevService.js). Each one gets `t`: a value that runs from 0 to 1 while
   its feature is the one on screen. Nothing here plays on a timer: every
   picture is drawn from `t`, so it follows the scroll forwards and backwards.

     responsive  a screen that shrinks from desktop to phone; its content
                 rearranges itself the way a responsive website does
     speed       a speed score that fills up to 100
     seo         search results in which "your website" climbs to first place
     mobile      a phone that fills in block by block, then the bigger
                 screens grow out of it */

import { useState } from "react";
import { m, useMotionTemplate, useMotionValueEvent, useTransform } from "framer-motion";
import { LuArrowUp, LuCheck, LuMonitor, LuSearch, LuSmartphone, LuTablet } from "react-icons/lu";
import { hero } from "./data";

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

/* ------------------------------------------------------------ Responsive */

const DEVICES = [
  { name: "Desktop", icon: LuMonitor },
  { name: "Tablet", icon: LuTablet },
  { name: "Phone", icon: LuSmartphone },
];

function ResponsiveDemo({ t }) {
  // The screen gets narrower
  const width = useTransform(t, (v) => `${100 - 66 * v}%`);
  const pixels = useTransform(t, (v) => `${Math.round(1440 - 1050 * v)}px`);

  // Which device the screen stands for right now (only the label needs it)
  const [device, setDevice] = useState(0);
  useMotionValueEvent(t, "change", (v) => {
    const next = v < 0.36 ? 0 : v < 0.74 ? 1 : 2;
    setDevice((current) => (current === next ? current : next));
  });
  const Icon = DEVICES[device].icon;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[5%]">
      {/* @container: the blocks inside arrange themselves by the width of
          this screen, not of the browser window. That is what makes them
          re-flow while the screen shrinks. */}
      <m.div
        style={{ width }}
        className="@container relative h-[80%] min-h-0 overflow-hidden rounded-xl border-[5px] border-plum bg-cloud shadow-[0_30px_60px_-36px_rgba(75,33,93,0.7)]"
      >
        <div className="flex h-full flex-col gap-[4%] p-[6%]">
          {/* navbar: links on wide screens, a menu button on narrow ones */}
          <div className="flex shrink-0 items-center justify-between">
            <span className="h-2.5 w-10 rounded-full bg-plum lg:h-3 lg:w-14" />
            <span className="hidden gap-2 @[230px]:flex">
              <span className="h-2 w-7 rounded-full bg-lilac" />
              <span className="h-2 w-7 rounded-full bg-lilac" />
              <span className="h-2 w-7 rounded-full bg-lilac" />
            </span>
            <span className="flex flex-col gap-[3px] @[230px]:hidden">
              <span className="h-[2px] w-4 rounded-full bg-plum" />
              <span className="h-[2px] w-4 rounded-full bg-plum" />
            </span>
          </div>
          {/* banner */}
          <div className="h-[26%] shrink-0 rounded-lg bg-gradient-to-br from-orchid-soft via-orchid to-plum p-[5%]">
            <span className="block h-2 w-[45%] rounded-full bg-white/80" />
            <span className="mt-2 block h-2 w-[28%] rounded-full bg-white/45" />
          </div>
          {/* cards: three in a row, then two, then one */}
          <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 gap-[5%] max-lg:@[150px]:grid-cols-2 max-lg:@[225px]:grid-cols-3 lg:@[250px]:grid-cols-2 lg:@[410px]:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((card) => (
              <span key={card} className="min-h-0 rounded-md border border-line bg-mist p-[8%]">
                <span className="block h-1.5 w-[60%] rounded-full bg-lilac" />
              </span>
            ))}
          </div>
        </div>
      </m.div>

      <div className="flex shrink-0 items-center gap-3 font-code text-[11px] uppercase tracking-[0.2em] text-plum lg:text-xs">
        <Icon className="text-base text-orchid" />
        {DEVICES[device].name}
        <m.span className="tabular-nums text-ink-mute">{pixels}</m.span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Speed */

const SPEED_BARS = ["Images", "Code", "Fonts"];
const GAUGE = "M 16 104 A 84 84 0 0 1 184 104";

function SpeedBar({ label, index, t }) {
  const fill = useTransform(t, (v) => clamp01((v - index * 0.14) / 0.56));
  const done = useTransform(fill, (v) => clamp01((v - 0.9) / 0.1));

  return (
    <div className="flex items-center gap-3">
      <span className="w-14 shrink-0 font-code text-[10px] uppercase tracking-[0.18em] text-ink-mute lg:w-16 lg:text-[11px]">
        {label}
      </span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-petal">
        <m.span
          style={{ scaleX: fill }}
          className="block h-full origin-left rounded-full bg-gradient-to-r from-orchid-soft to-plum"
        />
      </span>
      <m.span style={{ opacity: done, scale: done }} className="grid h-5 w-5 place-items-center rounded-sm bg-plum text-[11px] text-white">
        <LuCheck />
      </m.span>
    </div>
  );
}

function SpeedDemo({ t }) {
  const amount = useTransform(t, (v) => clamp01(v / 0.94));
  const score = useTransform(amount, (v) => Math.round(v * 100));

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[7%]">
      <div className="relative aspect-[200/112] h-[50%] max-w-full">
        <svg viewBox="0 0 200 112" className="h-full w-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="hts-speed-gauge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--color-orchid-soft)" />
              <stop offset="1" stopColor="var(--color-plum)" />
            </linearGradient>
          </defs>
          <path d={GAUGE} stroke="var(--color-petal)" strokeWidth="13" strokeLinecap="round" />
          <m.path
            d={GAUGE}
            stroke="url(#hts-speed-gauge)"
            strokeWidth="13"
            strokeLinecap="round"
            style={{ pathLength: amount }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <m.span className="font-display text-[clamp(2.2rem,min(6.5vw,11svh),5.2rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-plum">
            {score}
          </m.span>
          <span className="mt-1 font-code text-[10px] uppercase tracking-[0.24em] text-ink-mute lg:text-[11px]">
            Speed score
          </span>
        </div>
      </div>

      <div className="w-[82%] max-w-md space-y-[0.7rem]">
        {SPEED_BARS.map((label, index) => (
          <SpeedBar key={label} label={label} index={index} t={t} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- SEO */

const OTHERS = [0, 1, 2]; // the three results that start above "your website"

// One of the other results. It moves one place down at the moment "your
// website" passes it.
function OtherResult({ start, climb }) {
  const position = useTransform(climb, (v) => start + clamp01(v * 3 - (2 - start)));
  const move = useMotionTemplate`translateY(calc(${position} * (var(--row) + var(--gap))))`;

  return (
    <m.div
      style={{ transform: move }}
      className="absolute inset-x-0 top-0 flex h-[var(--row)] items-center gap-3 rounded-lg border border-line bg-mist px-4 will-change-transform"
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-lilac" />
      <span className="flex-1 space-y-1.5">
        <span className="block h-1.5 rounded-full bg-lilac" style={{ width: `${46 + start * 9}%` }} />
        <span className="block h-1.5 w-[30%] rounded-full bg-petal" />
      </span>
    </m.div>
  );
}

function SeoDemo({ t }) {
  // 0 -> 1 while "your website" climbs from fourth to first place
  const climb = useTransform(t, (v) => clamp01(v / 0.9));
  const position = useTransform(climb, (v) => 3 - 3 * v);
  const move = useMotionTemplate`translateY(calc(${position} * (var(--row) + var(--gap))))`;
  const rank = useTransform(position, (v) => `#${Math.round(v) + 1}`);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center [--gap:0.45rem] [--row:min(3.3rem,5.6svh)] lg:[--gap:0.7rem] lg:[--row:min(4.3rem,8.4svh)]">
      <div className="w-full max-w-lg">
        {/* the search box */}
        <div className="flex h-[min(2.75rem,7svh)] items-center gap-3 rounded-lg border border-line bg-cloud px-4 text-sm text-ink shadow-[0_14px_30px_-22px_rgba(75,33,93,0.7)]">
          <LuSearch className="shrink-0 text-orchid" />
          <span className="truncate">web development company</span>
        </div>

        {/* the results */}
        <div
          className="relative mt-[var(--gap)] lg:mt-4 h-[calc(var(--row)*4+var(--gap)*3)]"
        >
          {OTHERS.map((start) => (
            <OtherResult key={start} start={start} climb={climb} />
          ))}

          <m.div
            style={{ transform: move }}
            className="absolute inset-x-0 top-0 z-10 flex h-[var(--row)] items-center gap-3 rounded-lg bg-plum px-4 text-white shadow-[0_20px_40px_-20px_rgba(75,33,93,0.9)] will-change-transform"
          >
            <m.span className="w-8 shrink-0 font-display text-lg font-semibold tabular-nums text-lilac">
              {rank}
            </m.span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-sm font-medium lg:text-base">Your website</span>
              <span className="block truncate font-code text-[10px] text-white/60 lg:text-[11px]">
                {hero.address}
              </span>
            </span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/15 text-sm">
              <LuArrowUp />
            </span>
          </m.div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Mobile */

// A block inside the phone. Block 0 appears first, then 1, and so on.
function PhoneBlock({ order, t, className = "" }) {
  const shown = useTransform(t, (v) => clamp01((v - order * 0.1) / 0.14));
  const y = useTransform(shown, (v) => (1 - v) * 14);

  return <m.span style={{ opacity: shown, y }} className={`block ${className}`} />;
}

// A bigger screen that grows out from behind the phone.
function BiggerScreen({ label, from, t, className = "" }) {
  const shown = useTransform(t, (v) => clamp01((v - from) / (1 - from)));
  const scale = useTransform(shown, (v) => 0.55 + 0.45 * v);

  return (
    <m.div
      style={{ opacity: shown, scale }}
      className={`absolute left-1/2 top-1/2 max-w-full -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 border-dashed border-plum/35 ${className}`}
    >
      <span className="absolute right-3 top-2 font-code text-[10px] uppercase tracking-[0.2em] text-plum/70">
        {label}
      </span>
    </m.div>
  );
}

function MobileDemo({ t }) {
  return (
    <div className="relative h-full w-full">
      <BiggerScreen label="Desktop" from={0.68} t={t} className="aspect-[16/10] h-[86%]" />
      <BiggerScreen label="Tablet" from={0.5} t={t} className="aspect-[4/3.2] h-[70%]" />

      {/* the phone */}
      <div className="absolute left-1/2 top-1/2 flex aspect-[9/17] h-[90%] -translate-x-1/2 -translate-y-1/2 flex-col gap-[4%] rounded-xl border-[5px] border-plum bg-cloud p-[6%] shadow-[0_30px_60px_-34px_rgba(75,33,93,0.8)]">
        <span className="mx-auto h-1 w-[30%] shrink-0 rounded-full bg-plum/25" />
        <PhoneBlock order={0} t={t} className="h-[5%] w-[42%] shrink-0 rounded-sm bg-plum" />
        <PhoneBlock
          order={1}
          t={t}
          className="h-[30%] shrink-0 rounded-lg bg-gradient-to-br from-orchid-soft via-orchid to-plum"
        />
        <PhoneBlock order={2} t={t} className="h-[4%] w-[80%] shrink-0 rounded-sm bg-lilac" />
        <PhoneBlock order={3} t={t} className="h-[4%] w-[55%] shrink-0 rounded-sm bg-petal" />
        <PhoneBlock order={4} t={t} className="mt-auto h-[11%] shrink-0 rounded-md bg-plum" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

// kind = the `demo` of a feature in data.js
export default function FeatureDemo({ kind, t }) {
  if (kind === "responsive") return <ResponsiveDemo t={t} />;
  if (kind === "speed") return <SpeedDemo t={t} />;
  if (kind === "seo") return <SeoDemo t={t} />;
  return <MobileDemo t={t} />;
}
