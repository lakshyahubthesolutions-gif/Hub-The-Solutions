"use client";

import { VelocityMarquee } from "../../layouts/ui/Motion";
import { SectionHead, Wrap } from "./ui";
import { techs } from "./data";

const half = Math.ceil(techs.length / 2);
const rows = [techs.slice(0, half), techs.slice(half)];

function TechPill({ tech }) {
  const Icon = tech.icon;
  return (
    <span className="group mx-2 flex items-center gap-3 rounded-xl border border-line bg-cloud py-2.5 pl-2.5 pr-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-orchid-soft hover:shadow-[0_18px_30px_-18px_rgba(75,33,93,0.5)] sm:mx-2.5">
      <span
        className="grid h-11 w-11 place-items-center rounded-lg bg-mist text-xl transition-transform duration-700 ease-out-expo group-hover:rotate-[360deg]"
        style={{ color: tech.color }}
      >
        <Icon />
      </span>
      <span className="font-display text-lg font-medium tracking-[-0.01em] text-ink">{tech.name}</span>
    </span>
  );
}

export default function OurTechStack() {
  return (
    <section id="stack" className="relative py-20 lg:py-28">
      <Wrap>
        <SectionHead
          index="06"
          eyebrow="Our tech stack"
          parts={[
            ["Technologies", ""],
            ["we use", "text-orchid"],
          ]}
          description="We leverage the latest and most reliable technologies to build fast, secure, scalable, and modern web solutions."
        />
      </Wrap>

      <div className="[mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] mt-14 space-y-4 lg:mt-20 lg:space-y-5">
        {rows.map((row, i) => (
          <VelocityMarquee key={i} baseVelocity={i % 2 ? 3 : -3} pauseOnHover className="py-2">
            {row.map((tech) => (
              <TechPill key={tech.name} tech={tech} />
            ))}
          </VelocityMarquee>
        ))}
      </div>
    </section>
  );
}
