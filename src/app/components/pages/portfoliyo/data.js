// All the text and projects of the portfolio page live here so they are easy to edit.

/* ------------------------------------------------------------------- Hero */

export const hero = {
  label: "Our work",
  // [text, extra classes] pairs: the second part gets the accent colour
  headline: [
    ["We build modern", ""],
    ["digital experiences", "text-orchid"],
  ],
  lead: "A look at the websites, apps and platforms we have designed and built.",
};

/* --------------------------------------------------------------- Projects */

// Address of a project photo at a given width.
// `photo` in a project below is an Unsplash photo id: the part after "photo-"
// in the address of the picture.
export const photoUrl = (id, width) =>
  `https://images.unsplash.com/photo-${id}?q=70&w=${width}&auto=format&fit=crop`;

export const projects = [
  { title: "AI Dashboard Platform", category: "Web Development", photo: "1555066931-4365d14bab8c" },
  { title: "Crypto Trading App", category: "Blockchain", photo: "1639762681057-408e52192e55" },
  { title: "Cloud Hosting Website", category: "Cloud Services", photo: "1451187580459-43490279c0fa" },
  { title: "E-Commerce Platform", category: "UI/UX Design", photo: "1522202176988-66273c2fd55f" },
  { title: "School ERP System", category: "Management System", photo: "1509062522246-3755977927d7" },
  { title: "Machine Learning App", category: "Artificial Intelligence", photo: "1677442136019-21780ecad995" },
  { title: "Digital Marketing Site", category: "SEO & Marketing", photo: "1460925895917-afdab827c52f" },
  { title: "Real Estate Platform", category: "Business Website", photo: "1560518883-ce09059eeffa" },
  { title: "Fitness Mobile App", category: "Mobile Development", photo: "1517836357463-d25dfeac3438" },
  { title: "Startup Landing Page", category: "Creative Design", photo: "1498050108023-c5249f4df085" },
];

// The first few projects are shown as the big stacked cards, the rest in the grid.
export const FEATURED_COUNT = 4;

/* --------------------------------------------------------------- Sections */

export const featured = {
  heading: [
    ["Featured", ""],
    ["portfolio", "text-orchid"],
  ],
  description: "A closer look at four of our projects.",
  button: "Start a project like this",
};

export const more = {
  heading: [
    ["More work,", ""],
    ["more industries", "text-orchid"],
  ],
  description: "From school systems to fitness apps: a few more things we have built.",
};
