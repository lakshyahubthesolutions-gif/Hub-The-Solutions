// All the text of the Web Development service page lives here so it is easy to edit.

import { site } from "../../../layouts/site";

/* ------------------------------------------------------------------- Hero */

export const hero = {
  label: "Web development service",
  // [text, extra classes] pairs: the second part gets the accent colour
  headline: [
    ["Building powerful, modern", ""],
    ["digital solutions", "text-orchid"],
  ],
  lead: "We create fast, scalable and visually stunning websites that help businesses grow.",
  primary: "Get started",
  secondary: "Explore the service",
  secondaryShort: "Explore", // on phones, so both buttons fit side by side

  // The browser window under the headline: the address in its bar and the
  // little website that the code turns into.
  address: "yourbusiness.com",
  demoSite: {
    brand: "Bloom",
    links: ["Home", "Services", "Work", "Contact"],
    note: "Open for new projects",
    title: "Grow your business online.",
    button: "Get started",
    second: "See plans",
    stat: "+48%",
    statLabel: "visitors",
    cards: ["Fast", "Secure", "Responsive"],
  },
};

/* ------------------------------------------------------------------ Intro */

export const intro = {
  heading: [
    ["Build powerful digital experiences", ""],
    [`with ${site.name}`, "text-orchid"],
  ],
  // Wrap a word in *asterisks* to give it the accent colour.
  statement:
    "We build modern websites that are *fast,* *secure* and *easy* *to* *use* on every device, and that keep working as your business grows.",
  // The two rows of big words that slide past each other while you scroll.
  rowOne: ["Responsive", "Fast", "Secure", "Scalable"],
  rowTwo: ["SEO-friendly", "User-friendly", "Reliable", "Future-ready"],
  points: [
    {
      title: "Tailored to your goals",
      text: "Business websites, corporate platforms, custom web applications and portals.",
    },
    {
      title: "A real business tool",
      text: "Smooth navigation, an SEO-friendly structure and experiences people enjoy using.",
    },
    {
      title: "With you at every stage",
      text: "From planning and development to launch and support.",
    },
  ],
};

/* --------------------------------------------------------------- Features */

// `demo` picks the animated picture shown next to the text (see FeatureDemos.js).
export const features = {
  eyebrow: "What you get",
  heading: [
    ["Smart digital", ""],
    ["solutions", "text-orchid"],
  ],
  items: [
    {
      demo: "responsive",
      title: "Responsive Design",
      text: "Your website works seamlessly on desktops, tablets and phones, with layouts that adapt to every screen.",
    },
    {
      demo: "speed",
      title: "Fast Loading",
      text: "Lightning-fast websites, optimised for speed, better engagement and a smoother experience.",
    },
    {
      demo: "seo",
      title: "SEO Optimization",
      text: "Built with SEO best practices, to help your business rank higher on search engines.",
    },
    {
      demo: "mobile",
      title: "Mobile First Design",
      text: "Interfaces designed for phones first, focused on usability and accessibility.",
    },
  ],
};

/* ---------------------------------------------------------- Why choose us */

// Address of a photo at a given width. `photo` below is an Unsplash photo id:
// the part after "photo-" in the address of the picture.
export const photoUrl = (id, width) =>
  `https://images.unsplash.com/photo-${id}?q=70&w=${width}&auto=format&fit=crop`;

export const reasons = {
  heading: [
    ["Why choose", ""],
    [site.name, "text-orchid"],
  ],
  description:
    "Modern, scalable web solutions, delivered with quality and a commitment to your success.",
  items: [
    {
      title: "Modern and scalable",
      text: "Digital platforms designed to grow with your business and its future needs.",
      photo: "1516321318423-f06f85e504b3",
    },
    {
      title: "Fast, secure, optimized",
      text: "Strong security, fast loading and a smooth experience for every visitor.",
      photo: "1558494949-ef010cbdcc31",
    },
    {
      title: "Responsive and user-friendly",
      text: "Interfaces crafted to feel right on desktop, tablet and mobile.",
      photo: "1460925895917-afdab827c52f",
    },
    {
      title: "Made for your business",
      text: "Solutions shaped around your goals, your audience and your growth.",
      photo: "1522071820081-009f0129c71c",
    },
    {
      title: "Support you can count on",
      text: "Reliable support, clear communication and easy collaboration on every project.",
      photo: "1522202176988-66273c2fd55f",
    },
    {
      title: "Quality and innovation",
      text: "Modern solutions built to high standards of performance and quality.",
      photo: "1451187580459-43490279c0fa",
    },
  ],
};
