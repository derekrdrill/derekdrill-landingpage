export const siteConfig = {
  name: "Derek Drill",
  brand: {
    first: "Derek",
    last: "Drill",
    monogram: "DD",
  },
  role: "Lead UI Engineer",
  title: "Derek Drill | Lead UI Engineer",
  description:
    "Lead UI Engineer in Charlotte with 9+ years building React, Next.js, and TypeScript apps, focused on frontend architecture and design systems.",
  url: "https://www.derekdrill.com",
  location: "Charlotte, NC",
  email: "derekrdrill@gmail.com",
  socials: {
    github: "https://github.com/derekrdrill",
    linkedin: "https://www.linkedin.com/in/derek-drill",
  },
  resume: {
    href: "/brand/resume.pdf",
    label: "Résumé",
  },
  headshot: {
    src: "/brand/headshot.png",
    alt: "Portrait of Derek Drill",
  },
  bitmoji: {
    src: "/brand/bitmoji_thinking.png",
    alt: "Cartoon Derek, deep in thought",
    width: 398,
    height: 398,
  },
  notFoundBitmoji: {
    src: "/brand/derekBroken.png",
    alt: "Cartoon Derek looking a little broken",
    width: 398,
    height: 398,
  },
} as const;
