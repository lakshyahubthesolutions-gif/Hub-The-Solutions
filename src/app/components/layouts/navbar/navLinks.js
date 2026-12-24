// Navigation shared by the dark navbar and the light (home) navbar.

export const navLinks = [
  {
    to: "/",
    text: "Home",
  },

  {
    to: "/components/pages/about",
    text: "About",
  },

  {
    text: "Services",
    dropdown: [
      {
        category: "Web & Digital",
        items: [
          {
            to: "/components/pages/service/webdevelopment",
            text: "Web Development",
          },

          {
            to: "/components/pages/service/seoservice",
            text: "SEO Service",
          },

          {
            to: "/components/pages/service/social-media",
            text: "Social Media Branding",
          },

          {
            to: "/components/pages/service/gmb",
            text: "Google My Business",
          },

          {
            to: "/components/pages/service/ecommerce",
            text: "E-Commerce Solution",
          },

          {
            to: "/components/pages/service/custom-digital",
            text: "Custom Digital Solution",
          },
        ],
      },

      {
        category: "Security & Network",
        items: [
          {
            to: "/components/pages/service/cctv",
            text: "CCTV Solution",
          },

          {
            to: "/components/pages/service/security",
            text: "Security Surveillance",
          },

          {
            to: "/components/pages/service/network",
            text: "Network Service",
          },

          {
            to: "/components/pages/service/infrastructure",
            text: "Infrastructure Service",
          },
        ],
      },
    ],
  },

  {
    to: "/components/pages/portfoliyo",
    text: "Portfolio",
  },

  {
    to: "/components/pages/contact",
    text: "Contact",
  },
];
