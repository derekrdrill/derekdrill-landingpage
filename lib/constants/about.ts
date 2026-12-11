import type { SectionCopy } from "@/types/section";
import type { StackGroup } from "@/types/stack";

export const aboutSection: SectionCopy = {
  title: "About",
};

export const aboutParagraphs: readonly string[] = [
  "I'm a Lead UI Engineer in Charlotte, the Queen City. I've spent 9+ years building and leading frontend work, mostly in React, Next.js, and TypeScript, with some Vue, Nuxt, and Svelte along the way.",
  "I do my best work when design and product are looped in early, aligned on the problem, then shipping UI that's tested and built to last.",
];

export const lookingForHeading = "Looking for";

export const lookingForItems: readonly string[] = [
  "Hands-on Lead UI or Senior IC with real ownership of frontend architecture and delivery.",
  "Teams where design and engineering plan work together, not in handoffs.",
  "Clear priorities and a steady cadence, with room to ship without thrash.",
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
