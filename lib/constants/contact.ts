import type { SectionCopy } from "@/types/section";

export const contactSection: SectionCopy = {
  title: "Contact",
  subtitle:
    "Email me, connect on LinkedIn, or throw some time on my calendar :)",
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
