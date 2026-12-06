export type SectionId = "work" | "experience" | "about" | "contact";

export type SectionCopy = {
  readonly title: string;
  readonly subtitle?: string;
};

export type SectionNavEntry = {
  readonly id: SectionId;
  readonly navLabel: string;
};
