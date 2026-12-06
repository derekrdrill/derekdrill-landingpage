import type { HeroAction } from "@/types/hero";

import { siteConfig } from "./site";

export const heroContent = {
  availability: "Open to Senior & Staff frontend roles",
  greeting: "Welcome from the Queen City.",
  heading: "Hi, I'm Derek.",
  role: "Lead UI Engineer",
  description:
    "9+ years building React, Next.js, and TypeScript apps. I focus on UI architecture, design systems, and performance.",
} as const;

export const heroActions: readonly HeroAction[] = [
  { label: "View my work", href: "#work", variant: "primary" },
  {
    label: siteConfig.resume.label,
    href: siteConfig.resume.href,
    variant: "secondary",
    external: true,
    requiresAsset: siteConfig.resume.href,
  },
];
