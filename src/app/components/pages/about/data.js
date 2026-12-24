// All copy for the about page lives here so it is easy to edit.

import { IoShieldCheckmark } from "react-icons/io5";
import { FaRocket } from "react-icons/fa";
import { LuHandshake, LuHeartHandshake, LuMessagesSquare, LuPencilRuler } from "react-icons/lu";
import { site } from "../../layouts/site";

/* ------------------------------------------------------------------- Hero */

export const hero = {
  // [text, extra classes] pairs: the second part gets the accent colour
  headline: [
    ["Transforming ideas into", ""],
    ["digital experiences", "text-orchid"],
  ],
  lead: "We help businesses grow through creative design, reliable engineering and modern technology.",
  video: "/images/Abouyvideo.mp4",
  // Shown on the video once it fills the screen
  captionLabel: "Since day one",
  caption: [
    ["A small team with", ""],
    ["big ideas", "text-lilac"],
  ],
  captionText:
    "What started as a small team has grown into a passionate company dedicated to impactful web experiences and scalable digital products.",
};

/* ------------------------------------------------------------------ Story */

export const story = {
  heading: [
    ["We lead change from", ""],
    ["the frontlines", "text-orchid"],
  ],
  description: "What truly sets us apart is the trust we’ve earned from our clients.",
  image:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=75&w=1100&auto=format&fit=crop",
  title: "Building digital experiences that inspire",
  lead: `At ${site.name}, our journey began with a simple vision — to help businesses grow through innovative digital solutions and modern technology. What started as a small team with big ideas has now evolved into a passionate company dedicated to creating impactful web experiences and scalable digital products.`,
  paragraphs: [
    `We noticed that many businesses struggled to establish a strong online presence, manage modern technologies, and connect effectively with their customers. With a mission to bridge this gap, ${site.name} was founded to deliver reliable, creative, and result-driven solutions tailored to every client’s unique needs.`,
    "From website development and UI/UX design to scalable web applications and digital transformation services, we focus on building solutions that are not only visually impressive but also highly functional and performance-driven. Every project we take on reflects our commitment to quality, innovation, and long-term client success.",
  ],
  closing:
    "Our journey continues with a commitment to innovation, growth, and helping brands succeed in the digital world.",
};

/* ---------------------------------------------------------------- Numbers */

export const numbers = {
  heading: [
    ["The trust we’ve earned,", ""],
    ["in numbers", "text-lilac"],
  ],
  description: "Every number here stands for a business that trusted us with its idea.",
};

/* --------------------------------------------- Mission / vision / values */

export const approach = {
  heading: [
    ["Designing tomorrow", ""],
    ["together", "text-orchid"],
  ],
  image:
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=75&w=1000&auto=format&fit=crop",
};

export const principles = [
  {
    tag: "Mission",
    title: "Creating digital innovation",
    description: `At ${site.name}, our mission is to empower businesses with innovative digital solutions that drive growth and success. We aim to deliver high-quality web development, modern design, and reliable technology services that help brands build a strong online presence and achieve their goals.`,
  },
  {
    tag: "Vision",
    title: "Building a better future",
    description:
      "Our vision is to become a trusted global technology partner known for creativity, innovation, and excellence. We strive to create impactful digital experiences that help businesses adapt, grow, and succeed in the ever-evolving digital world.",
  },
  {
    tag: "Values",
    title: "Driven by values",
    description:
      "Innovation, transparency, and customer satisfaction guide everything we do. We listen first, stay open at every stage of a project, and value long-term relationships with our clients over quick wins.",
  },
];

/* ------------------------------------------------- What makes us special */

export const special = {
  heading: [
    ["Where creativity", ""],
    ["meets technology", "text-orchid"],
  ],
  // The scroll scene: two circles that travel towards each other and overlap.
  // left circle, the small word on the line between them, right circle,
  // and what shows where the two overlap.
  left: "Creativity",
  link: "meets",
  right: "Technology",
  mark: "HTS",
  // The one sentence under the circles.
  // Wrap a word in *asterisks* to give it the accent colour.
  quote:
    "We believe every business deserves innovative digital solutions that are *creative,* *reliable,* and *future-ready.*",
  // Three short points after the scene. Keep each text to one sentence.
  points: [
    {
      icon: LuMessagesSquare,
      title: "We listen first",
      text: "We understand your goals, ideas and challenges before we build.",
    },
    {
      icon: LuPencilRuler,
      title: "Made for you",
      text: "Custom solutions, built with attention to detail and performance.",
    },
    {
      icon: LuHandshake,
      title: "With you at every stage",
      text: "We work closely with you all the way, and stay for the long term.",
    },
  ],
};

/* ---------------------------------------------------------------- Promise */

export const promise = {
  heading: [
    ["Our working", ""],
    ["process", "text-orchid"],
  ],
  description:
    "We combine creativity, strategy, and technology to build powerful digital experiences for modern businesses.",
};

export const promises = [
  {
    icon: IoShieldCheckmark,
    title: "Quality First",
    description:
      "We deliver high-quality digital solutions with modern design and scalable development for your business.",
  },
  {
    icon: FaRocket,
    title: "Fast Delivery",
    description:
      "We focus on fast project execution with performance and clean development structure every time.",
  },
  {
    icon: LuHeartHandshake,
    title: "Client Support",
    description:
      "Long-term support and transparency are the key parts of our working process with every client.",
  },
];

/* ------------------------------------------------------------- What we do */

export const whatWeDo = {
  heading: [
    ["Six services,", ""],
    ["one team", "text-orchid"],
  ],
  description: "Design, development, SEO and support — all from one team.",
  // One photo per service, in the same order as `services` in home/data.js.
  // These are Unsplash photo ids: the part after "photo-" in the address of the picture.
  photos: [
    "1586717791821-3f44a563fa4c", // UI / UX Design: wireframes on a tablet
    "1498050108023-c5249f4df085", // Web Development: code on a laptop
    "1551650975-87deedd944c3", //    App Development: an app on a phone
    "1460925895917-afdab827c52f", // SEO Optimization: analytics charts
    "1499750310107-5fef28a66643", // CMS Solutions: laptop and notebook on a desk
    "1558494949-ef010cbdcc31", //    API Integration: cables in a server rack
  ],
};
