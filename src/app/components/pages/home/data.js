// All copy and lists for the home page live here so they are easy to edit.

import {
  FaPalette,
  FaCode,
  FaMobileAlt,
  FaSearch,
  FaWordpress,
  FaPlug,
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaFigma,
  FaGitAlt,
  FaAws,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiFlutter,
  SiAndroid,
  SiStrapi,
  SiSanity,
  SiVercel,
} from "react-icons/si";
import { TbBrandReactNative, TbSettingsAutomation } from "react-icons/tb";
import { DiRedis } from "react-icons/di";
import {
  HiOutlineRocketLaunch,
  HiOutlineLightBulb,
  HiOutlineCodeBracket,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { RiCustomerService2Line } from "react-icons/ri";
import { FiZap, FiUsers, FiCloud, FiCpu } from "react-icons/fi";

export const routes = {
  about: "/components/pages/about",
  portfolio: "/components/pages/portfoliyo",
  contact: "/components/pages/contact",
  webDevelopment: "/components/pages/service/webdevelopment",
  seo: "/components/pages/service/seoservice",
};

/* ------------------------------------------------------------------ About */

export const stats = [
  { to: 10, suffix: "+", label: "Years Experience" },
  { to: 320, suffix: "+", label: "Projects Delivered" },
  { to: 98, suffix: "%", label: "Client Satisfaction" },
  { to: 12, suffix: "+", label: "Countries Served" },
];

/* --------------------------------------------------------------- Services */

export const services = [
  {
    icon: FaPalette,
    title: "UI / UX Design",
    description:
      "User-centered interfaces designed in Figma with wireframes, prototypes, and pixel-perfect experiences.",
    tags: ["Figma", "Wireframing", "Prototype"],
    href: routes.contact,
  },
  {
    icon: FaCode,
    title: "Web Development",
    description:
      "Fast, scalable, and responsive websites built with modern frameworks and clean architecture.",
    tags: ["React", "Next.js", "Tailwind"],
    href: routes.webDevelopment,
  },
  {
    icon: FaMobileAlt,
    title: "App Development",
    description:
      "Custom mobile and web applications designed for startups and growing businesses.",
    tags: ["Flutter", "Android", "iOS"],
    href: routes.contact,
  },
  {
    icon: FaSearch,
    title: "SEO Optimization",
    description:
      "Improve your visibility with technical SEO, optimization strategies, and performance improvements.",
    tags: ["SEO", "Analytics", "Ranking"],
    href: routes.seo,
  },
  {
    icon: FaWordpress,
    title: "CMS Solutions",
    description:
      "Easy-to-manage content systems tailored for blogs, businesses, and enterprise platforms.",
    tags: ["WordPress", "Strapi", "Sanity"],
    href: routes.contact,
  },
  {
    icon: FaPlug,
    title: "API Integration",
    description:
      "Connect your apps with payment gateways, third-party APIs, and cloud-based services.",
    tags: ["REST API", "Firebase", "Cloud"],
    href: routes.contact,
  },
];

export const highlights = [
  { icon: FiZap, title: "Fast Delivery", subtitle: "MVP in 4–6 weeks" },
  { icon: FiUsers, title: "Expert Team", subtitle: "Professional developers" },
  { icon: FiCloud, title: "Cloud Ready", subtitle: "Secure scalable hosting" },
  { icon: FiCpu, title: "Modern Tech", subtitle: "Latest frameworks & tools" },
];

export const marqueeWords = services.map((s) => s.title);

/* ---------------------------------------------------------------- Process */

export const processSteps = [
  {
    key: "discover",
    title: "Discover",
    description:
      "We start with your goals, your users and your constraints, then turn them into a clear scope, timeline and estimate.",
    points: ["Business research", "User-focused planning", "Scope & roadmap"],
  },
  {
    key: "design",
    title: "Design",
    description:
      "Wireframes become interactive Figma prototypes, so you can click through the product before a line of code is written.",
    points: ["Wireframes", "Clickable prototype", "Design system"],
  },
  {
    key: "develop",
    title: "Develop",
    description:
      "We build in agile sprints with clean, scalable code — and you see real progress at the end of every sprint.",
    points: ["Agile sprints", "Sprint tracking", "Code reviews"],
  },
  {
    key: "launch",
    title: "Launch & Support",
    description:
      "We test, deploy and monitor your product, then stay on as your long-term technical partner.",
    points: ["Testing & QA", "Secure deployment", "Long-term support"],
  },
];

/* ------------------------------------------------------------------- Work */
// Same projects as the Portfolio page.

export const projects = [
  {
    title: "AI Dashboard Platform",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=75&w=900&auto=format&fit=crop",
  },
  {
    title: "Crypto Trading App",
    category: "Blockchain",
    image:
      "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=75&w=900&auto=format&fit=crop",
  },
  {
    title: "Cloud Hosting Website",
    category: "Cloud Services",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=75&w=900&auto=format&fit=crop",
  },
  {
    title: "School ERP System",
    category: "Management System",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=75&w=900&auto=format&fit=crop",
  },
  {
    title: "Real Estate Platform",
    category: "Business Website",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=75&w=900&auto=format&fit=crop",
  },
  {
    title: "Fitness Mobile App",
    category: "Mobile Development",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=75&w=900&auto=format&fit=crop",
  },
];

/* ---------------------------------------------------------- Why choose us */

export const reasons = [
  {
    icon: HiOutlineRocketLaunch,
    title: "Shipping on time",
    description:
      "We follow agile sprint planning with strict timelines and fast project execution.",
  },
  {
    icon: HiOutlineLightBulb,
    title: "Strategy-first thinking",
    description:
      "Every project begins with proper business research and user-focused planning.",
  },
  {
    icon: HiOutlineCodeBracket,
    title: "Clean scalable code",
    description:
      "Modern architecture and scalable coding standards for future-ready products.",
  },
  {
    icon: RiCustomerService2Line,
    title: "Dedicated support",
    description:
      "Continuous communication and long-term technical support for every client.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Security by default",
    description:
      "Security and performance optimization are integrated into every stage.",
  },
  {
    icon: TbSettingsAutomation,
    title: "Transparent process",
    description:
      "Clear workflow, sprint tracking, and real-time project updates for clients.",
  },
];

/* ------------------------------------------------------------- Tech stack */
// Colours are the brand colours, darkened where needed to read on a light surface.

export const techs = [
  { icon: FaReact, name: "React JS", color: "#149ECA" },
  { icon: SiNextdotjs, name: "Next.js", color: "#111111" },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { icon: SiTailwindcss, name: "Tailwind CSS", color: "#0EA5E9" },
  { icon: FaNodeJs, name: "Node.js", color: "#5A9150" },
  { icon: FaPython, name: "Python", color: "#3776AB" },
  { icon: SiStrapi, name: "Strapi", color: "#8C4BFF" },
  { icon: SiFirebase, name: "Firebase", color: "#F5820D" },
  { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { icon: SiPostgresql, name: "PostgreSQL", color: "#336791" },
  { icon: DiRedis, name: "Redis", color: "#D82C20" },
  { icon: SiSanity, name: "Sanity", color: "#F03E2F" },
  { icon: SiFlutter, name: "Flutter", color: "#0468D7" },
  { icon: TbBrandReactNative, name: "React Native", color: "#149ECA" },
  { icon: SiAndroid, name: "Android", color: "#2DA866" },
  { icon: FaFigma, name: "Figma", color: "#F24E1E" },
  { icon: FaDocker, name: "Docker", color: "#2496ED" },
  { icon: SiVercel, name: "Vercel", color: "#111111" },
  { icon: FaAws, name: "AWS", color: "#E88B00" },
  { icon: FaGitAlt, name: "Git", color: "#F05032" },
];

/* ----------------------------------------------------------- Testimonials */

export const testimonials = [
  {
    name: "James Carter",
    role: "Marketing Director",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "The team was professional, responsive, and delivered a stunning website that exceeded our expectations.",
  },
  {
    name: "Sophia Martinez",
    role: "Product Manager",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "They understood our requirements perfectly and built a fast, secure, and scalable web application.",
  },
  {
    name: "Daniel Brooks",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    review:
      "Great communication, on-time delivery, and excellent support throughout the project.",
  },
  {
    name: "Emily Watson",
    role: "Founder",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Amazing experience working with the team. Their creativity and technical expertise helped us launch successfully.",
  },
];

export const rating = { value: 4.9, outOf: 5 };

/* -------------------------------------------------------------------- FAQ */

export const faqs = [
  {
    q: "What services do you offer?",
    a: "We design and build websites, web applications and mobile apps, and support them with UI/UX design, SEO, CMS solutions and API integrations. We also provide security and network services such as CCTV, surveillance and infrastructure setup.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope. A focused MVP usually ships in 4–6 weeks, while larger platforms are planned in phases so you can launch early and keep improving.",
  },
  {
    q: "How much will my project cost?",
    a: "Every project is priced on its scope. After a short discovery call we send a clear proposal with milestones and timelines, so you know what you are paying for before we start.",
  },
  {
    q: "Which technologies do you work with?",
    a: "Mostly React, Next.js, Node.js, Python, Flutter and React Native, with databases like PostgreSQL and MongoDB and CMS platforms like WordPress, Strapi and Sanity. We pick the stack that fits your product, not the other way round.",
  },
  {
    q: "Will I be able to follow the progress?",
    a: "Yes. We work in sprints with a transparent workflow, sprint tracking and regular updates, so you always know what is done and what is next.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer continuous communication and long-term technical support, including monitoring, fixes, and new features as your product grows.",
  },
];
