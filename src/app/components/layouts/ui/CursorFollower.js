"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "./useMediaQuery";

// Dot + trailing ring. The ring grows over links/buttons, and shows a label
// over any element with a data-cursor="Label" attribute.
export default function CursorFollower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  // Only devices with a real mouse get the custom cursor.
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [mode, setMode] = useState("default"); // default | link | label
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const tagged = target?.closest("[data-cursor]");
      if (tagged) {
        setLabel(tagged.getAttribute("data-cursor") || "");
        setMode("label");
      } else if (target?.closest("a, button, [role='button'], input, select, textarea")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ring = {
    default: { width: 34, height: 34, backgroundColor: "rgba(139,71,155,0)", borderColor: "rgba(139,71,155,0.55)" },
    link: { width: 58, height: 58, backgroundColor: "rgba(139,71,155,0.12)", borderColor: "rgba(139,71,155,0.25)" },
    label: { width: 84, height: 84, backgroundColor: "rgba(75,33,93,0.92)", borderColor: "rgba(75,33,93,0)" },
  }[mode];

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9998]">
      <m.div
        className="absolute left-0 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-[11px] font-medium uppercase tracking-[0.14em] text-white"
        style={{ x: ringX, y: ringY }}
        animate={ring}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        {mode === "label" ? label : null}
      </m.div>
      <m.div
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orchid"
        style={{ x, y }}
        animate={{ scale: mode === "label" ? 0 : 1 }}
      />
    </div>
  );
}
