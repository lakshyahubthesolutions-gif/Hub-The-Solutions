// All the text of the SEO service page lives here so it is easy to edit.

import { FiSearch, FiTrendingUp, FiTarget, FiBarChart2, FiGlobe } from "react-icons/fi";
import { site } from "../../../layouts/site";

// Address of a photo at a given width.
// `photo` below is an Unsplash photo id: the part after "photo-" in the
// address of the picture.
export const photoUrl = (id, width) =>
  `https://images.unsplash.com/photo-${id}?q=70&w=${width}&auto=format&fit=crop`;

/* ------------------------------------------------------------------- Hero */

export const hero = {
  label: "SEO services",
  // [text, extra classes] pairs: the second part gets the accent colour
  headline: [
    ["Boost your rankings,", ""],
    ["grow your online presence", "text-orchid"],
  ],
  lead: "We provide result-driven SEO solutions that improve search visibility, increase organic traffic, and help your business reach the right audience online.",
  primary: "Start SEO growth",
  secondary: "Explore SEO services",

  // The search results under the headline.
  // `query` is typed into the search bar while you scroll: keep it short,
  // it has to fit the bar on a phone.
  query: "seo services near me",
  positionLabel: "Your position",
  siteTitle: "Your website",
  siteUrl: "www.yourbusiness.com",
  topLabel: "Top result",
  caption: "We move your website up the results, one position at a time.",
  captionText:
    "A higher position means more of the right people find you, without paying for every click.",
};

/* ------------------------------------------------------------------ Intro */

export const intro = {
  label: "SEO services",
  heading: [
    ["Grow your online visibility with", ""],
    [site.name, "text-orchid"],
  ],
  description: `At ${site.name}, we provide result-driven SEO services that help businesses improve search engine rankings, increase organic traffic, and build a stronger online presence.`,
  title: "Boost your visibility & grow organically",
  text: "Our strategies focus on optimizing website performance, enhancing visibility, and connecting your business with the right audience for long-term digital growth.",
  button: "Start SEO growth",
  points: [
    {
      title: "Target the right audience",
      description:
        "We perform in-depth keyword research to identify valuable search terms that help your business attract relevant traffic and improve online reach.",
    },
    {
      title: "Improve website performance",
      description:
        "Our team optimizes website structure, content, meta tags, and technical elements to enhance search engine visibility and user experience.",
    },
    {
      title: "Build a strong SEO foundation",
      description:
        "We improve page speed, mobile responsiveness, website performance, and overall technical structure to ensure better search engine indexing.",
    },
    {
      title: "Measure & improve results",
      description:
        "We continuously monitor SEO performance, analyze search trends, and optimize strategies to achieve sustainable growth and measurable results.",
    },
  ],
};

/* ---------------------------------------------------------- Built to rank */

export const foundations = {
  label: "Built to rank",
  heading: [
    ["A website that is", ""],
    ["built to rank", "text-orchid"],
  ],
  description:
    "Search engines reward websites that are fast, easy to use and work on every device. We make sure yours is.",
  items: [
    {
      title: "Responsive design",
      description:
        "Modern responsive websites that work perfectly across desktop, tablet, and mobile devices.",
      photo: "1498050108023-c5249f4df085",
    },
    {
      title: "Fast loading",
      description:
        "Optimized website performance with fast loading speed and smooth user experience.",
      photo: "1558494949-ef010cbdcc31",
    },
    {
      title: "SEO optimization",
      description:
        "SEO-friendly websites designed to improve visibility and search engine rankings.",
      photo: "1460925895917-afdab827c52f",
    },
    {
      title: "Mobile-first design",
      description:
        "Mobile-first interfaces focused on usability and modern digital experiences.",
      photo: "1516321318423-f06f85e504b3",
    },
  ],
};

/* --------------------------------------------------------------- Keywords */

export const keywords = {
  label: "Keywords",
  heading: [
    ["Be found for the words", ""],
    ["your customers type", "text-lilac"],
  ],
  description:
    "Every search is a customer looking for something. We find the searches that fit your business and put you in front of them.",
  button: "Find my keywords",
  // Three rows of example searches. The one marked with * is highlighted.
  rows: [
    [
      "best bakery near me",
      "*web design company",
      "emergency plumber open now",
      "buy running shoes online",
      "wedding photographer prices",
      "dentist open on sunday",
      "office furniture store",
    ],
    [
      "interior designer for small flat",
      "car service at home",
      "*seo services near me",
      "yoga classes for beginners",
      "ca for startup registration",
      "hotel with sea view",
      "laptop repair shop",
    ],
    [
      "home tutor for class 10",
      "cctv installation cost",
      "best gym in my area",
      "custom t-shirt printing",
      "*online store for my business",
      "packers and movers",
      "birthday cake delivery",
    ],
  ],
};

/* --------------------------------------------------------------- Services */

export const services = {
  label: "Our SEO services",
  heading: [
    ["Keyword research", ""],
    ["& strategy", "text-orchid"],
  ],
  description:
    "Five services that work together, from the first keyword to customers around the world.",
  // The card marked `featured` is the tall one in the middle.
  items: [
    {
      icon: FiSearch,
      title: "Keyword Research",
      description:
        "Find high-performing keywords that help your business rank better and attract the right audience.",
    },
    {
      icon: FiTrendingUp,
      title: "SEO Strategy",
      description:
        "Build a complete SEO strategy to improve rankings, traffic, and online visibility for long-term growth.",
      featured: true,
      photo: "1551288049-bebda4e38f71",
    },
    {
      icon: FiTarget,
      title: "Target Analysis",
      description:
        "Understand your audience and competitors to create a powerful SEO campaign for your business.",
    },
    {
      icon: FiBarChart2,
      title: "Performance Tracking",
      description:
        "Track SEO performance with analytics and reporting to monitor growth and improvements.",
    },
    {
      icon: FiGlobe,
      title: "Global Reach",
      description:
        "Expand your online presence and connect with customers worldwide through advanced SEO solutions.",
    },
  ],
};

/* ---------------------------------------------------------------- Process */

export const process = {
  label: "Our SEO process",
  heading: [
    ["From the first audit", ""],
    ["to page one", "text-orchid"],
  ],
  description: "Five clear steps. Your visibility grows with every one of them.",
  axis: "Search visibility",
  // Keep every description to one short sentence: the cards are small.
  steps: [
    {
      title: "Audit",
      description: "We check your website's speed, structure and content to see what holds it back.",
    },
    {
      title: "Research",
      description: "We find the keywords your customers use and study what your competitors rank for.",
    },
    {
      title: "Optimise",
      description: "We fix the technical issues and tune your pages, titles and content.",
    },
    {
      title: "Build authority",
      description: "We earn quality links and publish content that search engines trust.",
    },
    {
      title: "Measure & grow",
      description: "We track rankings and traffic, report every month and keep improving.",
    },
  ],
};

/* ----------------------------------------------------------------- Report */

export const report = {
  label: "Reporting",
  heading: [
    ["See exactly what your", ""],
    ["SEO is doing", "text-orchid"],
  ],
  description: "No guesswork. Every month you get one clear report, in plain language.",
  // The report card. The figures on it are an example, not real results.
  card: {
    title: "Monthly SEO report",
    note: "Sample data",
    chart: "Organic traffic",
    // one bar per month, as a percentage of the chart's height
    bars: [20, 28, 25, 36, 44, 41, 55, 63, 72, 90],
    health: { label: "Site health", value: 94 },
    figures: [
      { label: "Organic clicks", value: 4820 },
      { label: "Keywords in top 10", value: 36 },
      { label: "Pages indexed", value: 128 },
    ],
  },
  items: [
    { title: "Keyword rankings", text: "Where you stand for every keyword we target." },
    { title: "Organic traffic", text: "How many people found you through search." },
    { title: "Technical health", text: "What we fixed and what still needs attention." },
    { title: "Leads & enquiries", text: "What that traffic turned into for your business." },
    { title: "Next month's plan", text: "What we will work on next, and why." },
  ],
};
