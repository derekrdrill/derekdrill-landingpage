import type { ProjectCaseStudyBlockKey } from "@/types/project";

export const caseStudyCopy = {
  backLabel: "All work",
  nextLabel: "Next case study",
  docsHeading: "Go deeper",
  facts: {
    year: "Timeline",
    role: "Role",
    stack: "Stack",
  },
} as const;

export const caseStudyBlocks: readonly {
  key: ProjectCaseStudyBlockKey;
  heading: string;
}[] = [
  { key: "problem", heading: "Problem" },
  { key: "approach", heading: "Approach" },
  { key: "decisions", heading: "Key decisions" },
  { key: "outcomes", heading: "Outcome" },
];
