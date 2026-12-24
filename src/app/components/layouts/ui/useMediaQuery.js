"use client";

import { useCallback, useSyncExternalStore } from "react";

// true while the screen matches a CSS media query, and kept up to date.
// The server cannot know, so the page always arrives as "false"; a browser
// where it is true swaps over as soon as the page is running. (Asking the
// browser directly while React attaches to the page would give a different
// page than the server sent, which React reports as an error.)
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

// A screen wide enough for the desktop layouts (same breakpoint as lg:).
export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");

// Animations are turned off in the visitor's system.
export const useMotionOff = () => useMediaQuery("(prefers-reduced-motion: reduce)");

// Should a scroll scene be replaced by its plain version?
// Yes when animations are turned off in the system, or when the screen is
// too low for a pinned scene (a phone held sideways, a very low window).
// The comma in the query means "or".
export const usePlainVersion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce), (max-height: 599px) and (orientation: landscape)");
