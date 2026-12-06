import type { SectionCopy } from "@/types/section";

export const contactSection: SectionCopy = {
  title: "Contact",
  subtitle: "Open to Senior, Staff, and Lead frontend roles. Email is the fastest way to reach me.",
};

export const contactCopy = {
  scheduler: {
    prompt: "Prefer a call?",
    openLabel: "Pick a time",
    closeLabel: "Hide calendar",
  },
} as const;

export const schedulerConfig = {
  calLink: "derekdrillwebdev/30min",
  height: "650px",
} as const;
