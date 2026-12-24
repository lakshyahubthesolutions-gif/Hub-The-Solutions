"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "../ui/IntentLink";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import { FiArrowUpRight } from "react-icons/fi";
import { navLinks } from "./navLinks";
import NavMenu from "./NavMenu";
import { site } from "../site";
import { EASE } from "../ui/Motion";

// Label that rolls up and is replaced by an orchid copy on hover.
function RollText({ children }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full text-orchid transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

/* How the navbar behaves while scrolling:

     at the very top      full bar: logo + all links
     after COMPACT_AFTER  shrinks to a small pill: logo + two-line menu button
     next section arrives slides away while scrolling down
     scrolling up         the small pill comes back (the full bar only at the top) */
const COMPACT_AFTER = 60; // px scrolled before the bar shrinks
const HIDE_AFTER = 0.7; // screens scrolled before it hides (the hero's panel has taken over by then)

function NavbarHome() {
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const closeMenu = () => setMenuOpen(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const nextCompact = latest > COMPACT_AFTER;

    setCompact(nextCompact);
    if (nextCompact) {
      setServicesOpen(false);
    } else if (menuOpen && window.matchMedia("(min-width: 1024px)").matches) {
      // back at the top on desktop the full links return, so the small menu closes
      closeMenu();
    }

    // Hide while scrolling down, come back as soon as the user scrolls up.
    setHidden(latest > previous && latest > window.innerHeight * HIDE_AFTER && !menuOpen);
  });

  // Close the menu with Escape or a click anywhere outside the navbar.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onPointerDown = (e) => {
      if (!e.target.closest("[data-nav-surface]")) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    // the menu covers the page, so the page underneath must not scroll
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Page scroll progress */}
      <m.div
        aria-hidden
        className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-plum via-orchid to-orchid-soft"
        style={{ scaleX: progress }}
      />

      {/* Floating navbar. h-0 so the page content flows underneath it.
          initial={false}: the navbar is in the page from the very first paint.
          Its drop-in is the CSS animation animate-nav-in on the wrapper below, so
          it does not wait for the scripts to load; framer-motion only moves
          it out of the way and back while scrolling. */}
      <m.header
        className="sticky top-0 z-50 h-0 font-body"
        initial={false}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {/* pointer-events-none: the empty space beside the small bar must not block the page */}
        <div className="animate-nav-in pointer-events-none mx-auto max-w-[96rem] px-3 pt-3 sm:px-4 lg:px-5">
          <div
            data-nav-surface
            className={`pointer-events-auto relative mx-auto flex w-full items-center justify-between rounded-xl border py-2 pl-6 pr-3 backdrop-blur-xl transition-all duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
              compact
                ? "max-w-[20rem]"
                : "max-w-full lg:pr-10"
            } ${
              compact || menuOpen
                ? "border-line bg-cloud/85 shadow-[0_12px_40px_-12px_rgba(75,33,93,0.28)]"
                : "border-transparent bg-cloud/50"
            }`}
          >
            {/* Logo */}
            <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
              <Image
                src="/images/logo-plum.svg"
                alt={site.name}
                width={98}
                height={40}
                priority
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Desktop links: fade out and get squeezed away when the bar shrinks */}
            <nav
              inert={compact}
              className={`hidden min-w-0 items-center gap-9 transition-opacity lg:flex ${
                compact ? "overflow-hidden opacity-0 duration-200" : "opacity-100 delay-500 duration-500"
              }`}
            >
              {navLinks.map((item) =>
                !item.dropdown ? (
                  <Link key={item.text} href={item.to} className="group text-[17px] font-medium text-ink-soft">
                    <RollText>{item.text}</RollText>
                  </Link>
                ) : (
                  <div
                    key={item.text}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                      className="group flex items-center gap-1 text-[17px] font-medium text-ink-soft"
                    >
                      <RollText>{item.text}</RollText>
                      <HiChevronDown
                        className={`h-[18px] w-[18px] transition-transform duration-300 ${servicesOpen ? "rotate-180 text-orchid" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <m.div
                          className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-6"
                          initial={{ opacity: 0, y: 12, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <div className="grid grid-cols-2 gap-2 rounded-xl border border-line bg-cloud p-3 shadow-[0_30px_70px_-20px_rgba(75,33,93,0.35)]">
                            {item.dropdown.map((group) => (
                              <div key={group.category} className="rounded-xl bg-mist p-4">
                                <p className="font-code text-[11px] uppercase tracking-[0.16em] text-orchid">
                                  {group.category}
                                </p>
                                <ul className="mt-3 space-y-0.5">
                                  {group.items.map((service) => (
                                    <li key={service.text}>
                                      <Link
                                        href={service.to}
                                        className="group/item flex items-center justify-between rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors duration-300 hover:bg-cloud hover:text-plum"
                                      >
                                        {service.text}
                                        <FiArrowUpRight className="-translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              )}
            </nav>

            {/* Two-line menu button: always on phones, on desktop only once the bar is small */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              className={`relative grid h-10 w-10 shrink-0 place-items-center text-plum transition-all duration-500 hover:text-orchid ${
                compact ? "" : "lg:invisible lg:w-0 lg:opacity-0"
              }`}
            >
              <span
                className={`absolute h-0.5 w-7 rounded-full bg-current transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[5px]"}`}
              />
              <span
                className={`absolute h-0.5 w-7 rounded-full bg-current transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[5px]"}`}
              />
            </button>
          </div>

        </div>
      </m.header>

      {/* Full-screen menu (NavMenu.js). Rendered outside the header, whose
          transform would trap a fixed child. It is only in the page while it
          is open, so it starts fresh every time. */}
      <AnimatePresence>{menuOpen && <NavMenu key="menu" onClose={closeMenu} />}</AnimatePresence>
    </>
  );
}

export default NavbarHome;
