// All the text of the contact page lives here so it is easy to edit.
// The contact details themselves (email, phone, WhatsApp) come from
// layouts/site.js, the one place they are kept for the whole site.

import { HiOutlineMail } from "react-icons/hi";
import { BsTelephone } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { site } from "../../layouts/site";

/* ------------------------------------------------------------------- Hero */

export const hero = {
  label: "Contact us",
  // [text, extra classes] pairs: the second part gets the accent colour
  headline: [
    ["Let's start a", ""],
    ["conversation", "text-orchid"],
  ],
  lead: "Tell us about your idea. We reply within 24 hours.",
};

// The chat under the headline. It writes itself while the visitor scrolls.
// from: "you" = the visitor (left side), "hts" = us (right side).
// The message with link: true is a button that jumps to the form.
export const chat = [
  { from: "you", text: "Hi! I have an idea for a new website." },
  { from: "hts", text: "Great. Tell us a little about it." },
  { from: "you", text: "How soon can we talk?" },
  { from: "hts", text: "We reply within 24 hours." },
  { from: "hts", text: "Your turn. Write to us below.", link: true },
];

/* ---------------------------------------------------------------- Marquee */

export const phrases = [
  "Say hello",
  "Start a project",
  "Get a quote",
  "Ask a question",
  "Share an idea",
  "Book a call",
];

/* ----------------------------------------------------- Reach us directly */

export const ways = {
  heading: [
    ["Prefer to reach us", ""],
    ["directly?", "text-orchid"],
  ],
  description: "Pick whichever suits you best. We reply within 24 hours.",
};

// cursor: the word shown next to the mouse while it is over the row.
export const channels = [
  {
    icon: HiOutlineMail,
    label: "Email us",
    value: site.email,
    note: "Send us an email anytime",
    href: `mailto:${site.email}`,
    cursor: "Email",
  },
  {
    icon: BsTelephone,
    label: "Call us",
    value: site.phone,
    note: "Available Mon - Fri",
    href: site.phoneHref,
    cursor: "Call",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "Chat with us",
    note: site.phone,
    href: site.whatsapp,
    newTab: true,
    cursor: "Chat",
  },
  {
    icon: FiMapPin,
    label: "Find us",
    value: site.location,
    note: "See us on the map",
    href: "#map",
    cursor: "Map",
  },
];

/* -------------------------------------------------------------------- Map */

export const map = {
  heading: [
    ["Find us on", ""],
    ["the map", "text-orchid"],
  ],
  description: "Our office location. Open the map for directions.",
  // The same Google Maps embed the page had before. To change the place:
  // Google Maps -> Share -> Embed a map -> copy the address inside src="...".
  embed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.3108839325973!2d75.89490117435895!3d22.753841226305074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396303240c27f8db%3A0x21403554a7561e69!2sBhavans%20CivilTech%20LLP!5e0!3m2!1sen!2sin!4v1779970955486!5m2!1sen!2sin",
  // Opens the same spot in Google Maps itself.
  link: "https://www.google.com/maps/search/?api=1&query=22.753841226305074,75.89490117435895",
  cardLabel: "Our location",
  cardNote: "Working across time zones",
  button: "Open in Google Maps",
};
