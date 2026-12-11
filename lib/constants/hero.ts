import type { HeroAction } from "@/types/hero";

import { siteConfig } from "./site";

export const heroContent = {
  availability: "Open to work",
  greeting: "Welcome from the Queen City.",
  heading: "Hi, I'm Derek.",
  role: "Lead UI Engineer",
  description:
    "I lead frontend for marketing and internal teams, on workflow apps, design systems, and page builders for campaigns and landing pages. I ship usable UI in weeks, not quarters. Nine-plus years experience, with heavy focus on React, Next.js, TypeScript and experience across the full stack.",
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
