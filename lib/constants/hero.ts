import type { HeroAction } from "@/types/hero";

import { siteConfig } from "./site";

export const heroContent = {
  availability: "Open to work",
  greeting: "Welcome from the Queen City.",
  heading: "Hi, I'm Derek.",
  role: "Lead UI Engineer",
  description:
    "I lead UI engineering for web products: thoughtful interfaces, design systems, and the frontend architecture behind them. I ship polished, highly functional UI in weeks, not quarters. Nine-plus years in React, Next.js, and TypeScript, with full-stack work when the product needs it.",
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
