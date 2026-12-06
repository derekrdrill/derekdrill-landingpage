import type { SectionCopy } from "@/types/section";
import type { StackGroup } from "@/types/stack";

export const aboutSection: SectionCopy = {
  title: "About",
};

export const aboutParagraphs: readonly string[] = [
  "I'm a Lead UI Engineer in Charlotte, the Queen City. I've spent 9+ years building and leading frontend work, mostly in React, Next.js, and TypeScript, with some Vue, Nuxt, and Svelte along the way.",
  "I care about maintainable, type-safe code, accessibility, and testing, and about technical decisions that line up with product goals. I do my best work on teams that care about the same things.",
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
