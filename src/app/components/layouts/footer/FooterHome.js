"use client";

import Image from "next/image";
import Link from "../ui/IntentLink";
import { m, useMotionValue, useSpring } from "framer-motion";
import {
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { site } from "../site";
import { navLinks } from "../navbar/navLinks";
import { EASE, Reveal, SplitWords } from "../ui/Motion";

const socials = [
  { icon: FaTwitter, label: "Twitter", href: site.socials.twitter },
  { icon: FaLinkedinIn, label: "LinkedIn", href: site.socials.linkedin },
  { icon: FaInstagram, label: "Instagram", href: site.socials.instagram },
  { icon: FaYoutube, label: "YouTube", href: site.socials.youtube },
  { icon: FaGithub, label: "GitHub", href: site.socials.github },
];

const services = [
  { text: "Web Development", to: "/components/pages/service/webdevelopment" },
  { text: "SEO Optimization", to: "/components/pages/service/seoservice" },
  { text: "UI/UX Design", to: site.contactPage },
  { text: "App Development", to: site.contactPage },
  { text: "API Integration", to: site.contactPage },
];

const company = navLinks.filter((item) => item.to);

const WORDMARK = "HUB THE SOLUTIONS";
const YEAR = new Date().getFullYear();

/* ------------------------------------------------------- WhatsApp badge */

// The WhatsApp button: a green square with the label beside it.
function WhatsAppBadge() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Chat"
      className="group inline-flex items-center gap-5"
    >
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-[#25D366] text-[32px] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] transition-transform duration-500 ease-out-expo group-hover:scale-110">
        <FaWhatsapp />
      </span>

      <span>
        <span className="block font-display text-xl font-medium text-ink transition-colors duration-300 group-hover:text-plum">
          Chat on WhatsApp
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-ink-soft">
          {site.phone}
          <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>
  );
}

/* --------------------------------------------------------------- Footer */

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-ink-soft transition-colors duration-300 hover:text-plum"
    >
      <span className="h-px w-0 bg-orchid transition-all duration-300 ease-out-expo group-hover:w-4" />
      {children}
    </Link>
  );
}

function FooterHome() {
  // A soft glow that follows the mouse around the footer.
  const glowX = useMotionValue(260);
  const glowY = useMotionValue(150);
  const x = useSpring(glowX, { stiffness: 60, damping: 20 });
  const y = useSpring(glowY, { stiffness: 60, damping: 20 });

  const onMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    glowX.set(e.clientX - box.left);
    glowY.set(e.clientY - box.top);
  };

  return (
    <footer
      id="footer"
      onMouseMove={onMouseMove}
      className="relative overflow-hidden bg-petal font-body text-ink"
    >
      <m.div
        aria-hidden
        style={{ x, y }}
        className="blob pointer-events-none absolute left-0 top-0 -ml-[28.75rem] -mt-[28.75rem] h-[57.5rem] w-[57.5rem] will-change-transform [--blob:rgba(139,71,155,0.25)]"
      />

      <div className="relative mx-auto max-w-[84rem] px-5 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        {/* Contact strip: email · phone · location side by side, in the heading font */}
        <Reveal>
          <div className="grid grid-cols-1 border-b border-plum/10 pb-10 md:grid-cols-3 lg:pb-14">
            {[
              { label: "Email us", value: site.email, href: `mailto:${site.email}` },
              { label: "Call us", value: site.phone, href: site.phoneHref },
              { label: "Find us", value: site.location },
            ].map((item, i) => {
              const Tag = item.href ? "a" : "div";
              return (
                <Tag
                  key={item.label}
                  {...(item.href ? { href: item.href } : {})}
                  className={`group block min-w-0 py-5 md:py-0 ${
                    i > 0 ? "border-t border-plum/10 md:border-l md:border-t-0 md:pl-8 lg:pl-10" : "md:pr-8"
                  }`}
                >
                  <span className="font-code text-xs uppercase tracking-[0.18em] text-orchid">{item.label}</span>
                  <span className="mt-3 flex items-center gap-3 min-w-0 break-all font-display text-[clamp(1.1rem,1.55vw,1.45rem)] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-plum">
                    {item.value}
                    {item.href ? (
                      <FiArrowUpRight className="shrink-0 text-orchid transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
                    ) : null}
                  </span>
                </Tag>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {/* Brand: logo, one line, WhatsApp */}
          <div className="lg:col-span-5">
            <Reveal>
              <Image
                src="/images/logo-plum.svg"
                alt={site.name}
                width={150}
                height={62}
                className="h-12 w-auto object-contain"
              />
            </Reveal>
            <SplitWords
              as="p"
              parts={[
                ["Have an idea?", ""],
                ["Let’s build it.", "text-orchid"],
              ]}
              className="mt-5 max-w-[8em] font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink"
            />
            <Reveal delay={0.15} className="mt-6">
              <WhatsAppBadge />
            </Reveal>
          </div>

          {/* Services */}
          <Reveal delay={0.08} className="lg:col-span-2">
            <h3 className="font-code text-xs uppercase tracking-[0.18em] text-orchid">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((item) => (
                <li key={item.text}>
                  <FooterLink href={item.to}>{item.text}</FooterLink>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Company */}
          <Reveal delay={0.16} className="lg:col-span-2">
            <h3 className="font-code text-xs uppercase tracking-[0.18em] text-orchid">Company</h3>
            <ul className="mt-5 space-y-3">
              {company.map((item) => (
                <li key={item.text}>  
                  <FooterLink href={item.to}>{item.text}</FooterLink>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Follow (contact details now sit in the strip at the top) */}
          <Reveal delay={0.24} className="lg:col-span-3">
            <h3 className="font-code text-xs uppercase tracking-[0.18em] text-orchid">Follow us</h3>
            <p className="mt-5 text-ink-soft">We reply within 24 hours.</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-plum/15 text-plum transition-all duration-300 hover:-translate-y-1 hover:border-plum hover:bg-plum hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Giant wordmark — letters rise one by one.
            Sized in container units (cqw) so it always spans the row exactly. */}
        <div className="@container mt-14 lg:mt-16">
          <m.div
            aria-hidden
            className="flex select-none justify-between overflow-hidden font-display text-[10.3cqw] font-semibold leading-[0.9] tracking-[-0.04em]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}
          >
            {WORDMARK.split("").map((char, i) => (
              <m.span
                key={i}
                className={char === " " ? "w-[2.5cqw]" : "outlined transition-[color,-webkit-text-stroke-color] duration-700 ease-[ease] hover:text-plum hover:duration-[120ms] hover:[-webkit-text-stroke-color:var(--color-plum)] inline-block"}
                variants={{
                  hidden: { y: "100%" },
                  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
                }}
              >
                {char === " " ? "" : char}
              </m.span>
            ))}
          </m.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-plum/10 py-6 text-sm text-ink-mute md:flex-row">
          <p>
            © {YEAR} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <span className="cursor-pointer whitespace-nowrap transition-colors hover:text-plum">Privacy Policy</span>
            <span className="cursor-pointer whitespace-nowrap transition-colors hover:text-plum">Terms of Service</span>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 whitespace-nowrap font-medium text-plum"
            >
              Back to top
              <span className="grid h-8 w-8 place-items-center rounded-md bg-plum text-white transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
                <FiArrowUp />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterHome;
