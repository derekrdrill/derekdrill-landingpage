export type ExperienceHighlight = {
  readonly title: string;
  readonly description: string;
  /** Kickoff-to-ship window, e.g. "6 weeks". */
  readonly duration?: string;
  /** Status note shown next to the title, e.g. "In development". */
  readonly status?: string;
  /** Public example of the work. Omit for internal or auth-gated tools. */
  readonly link?: {
    readonly href: string;
    readonly label: string;
  };
};

export type ExperienceRole = {
  readonly id: string;
  readonly title: string;
  readonly company: string;
  readonly summary: string;
  readonly highlights: readonly ExperienceHighlight[];
};

export type EarlierRole = {
  readonly title: string;
  readonly company: string;
};
