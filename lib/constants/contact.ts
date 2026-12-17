import type { SectionCopy } from "@/types/section";

export const contactSection: SectionCopy = {
  title: "Contact",
  subtitle: "Email, LinkedIn, or the calendar below if you want to connect.",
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
