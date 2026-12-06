export type ProjectLinkType = "live" | "source" | "docs";

export type ProjectLink = {
  readonly type: ProjectLinkType;
  readonly href: string;
  /** Overrides the default label for the link type (e.g. "API source"). */
  readonly label?: string;
};

export type ProjectMedia =
  | {
      readonly type: "image";
      readonly src: string;
      readonly alt: string;
      readonly width: number;
      readonly height: number;
    }
  | {
      readonly type: "video";
      readonly src: string;
      readonly alt: string;
      readonly width: number;
      readonly height: number;
      readonly poster: string;
    };

export type ProjectDocLink = {
  readonly title: string;
  readonly href: string;
  readonly description: string;
};

export type ProjectCaseStudy = {
  readonly problem: string;
  readonly approach: string;
  readonly decisions: readonly string[];
  readonly outcomes: readonly string[];
  /** Deep links into the project's own docs, rendered as a "Go deeper" list. */
  readonly docs?: readonly ProjectDocLink[];
};

export type ProjectCaseStudyBlockKey = Exclude<keyof ProjectCaseStudy, "docs">;

export type Project = {
  readonly slug: string;
  readonly name: string;
  readonly title: string;
  readonly summary: string;
  /** Featured projects get the large, alternating layout and appear in the hero. */
  readonly featured: boolean;
  readonly order: number;
  readonly year: string;
  readonly role: string;
  readonly media: ProjectMedia;
  readonly tags: readonly string[];
  readonly links: readonly ProjectLink[];
  /** When present, a /work/[slug] case study page is generated. */
  readonly caseStudy?: ProjectCaseStudy;
};
