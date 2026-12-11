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
    "Lead UI Engineer in Charlotte. Frontend for marketing and internal teams with experience across the full stack: workflow apps, design systems, page builders, marketing initiatives, landing pages, etc. React, Next.js, TypeScript, Tailwind, Sanity CMS, and more!",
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
