import type { SectionCopy } from "@/types/section";
import type { StackGroup } from "@/types/stack";

export const aboutSection: SectionCopy = {
  title: "About",
};

export const aboutParagraphs: readonly string[] = [
  "I'm a Lead UI Engineer in Charlotte, the Queen City. I've spent 9+ years building and leading frontend work, mostly in React, Next.js, and TypeScript, with some Vue, Nuxt, and Svelte along the way.",
  "Day to day that means component libraries, CMS-driven pages, and workflow apps, usually alongside design and product partners, with testing and accessibility baked in from the start.",
];

export const aboutPortraitCaption = "Hover for the unofficial headshot.";

export const stackHeading = "Stack";

export const stackGroups: readonly StackGroup[] = [
  {
    id: "core",
    label: "Core",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue / Nuxt", "Svelte"],
  },
  {
    id: "quality",
    label: "Testing & quality",
    items: ["Jest", "Vitest", "Testing Library", "Playwright", "Storybook", "Accessibility"],
  },
  {
    id: "platform",
    label: "Data & tooling",
    items: ["React Query", "Zustand", "Node / Express", "MongoDB", "Sanity", "Vercel"],
  },
];
