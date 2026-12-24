"use client";

// Link used by the pages, the navbar and the footer.
//
// A normal <Link> starts downloading the page it points to as soon as the link
// is on screen, so every visitor would download the other pages in the
// background while the page they asked for is still loading.
//
// This link waits until the visitor shows interest in it (mouse over, keyboard
// focus or the start of a tap) and only then lets Next.js fetch the page, so a
// click still feels fast. It takes the same props as next/link.

import Link from "next/link";
import { useState } from "react";

export default function IntentLink({ onMouseEnter, onFocus, onTouchStart, ...rest }) {
  const [wanted, setWanted] = useState(false);

  return (
    <Link
      {...rest}
      prefetch={wanted ? null : false}
      onMouseEnter={(event) => {
        setWanted(true);
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        setWanted(true);
        onFocus?.(event);
      }}
      onTouchStart={(event) => {
        setWanted(true);
        onTouchStart?.(event);
      }}
    />
  );
}
