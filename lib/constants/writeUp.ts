import type { ProjectWriteUpBlockKey } from "@/types/project";

export const writeUpCopy = {
  backLabel: "All work",
  writeUpLabel: "Write-up",
  nextLabel: "Next write-up",
  docsHeading: "Go deeper",
  facts: {
    year: "Timeline",
    role: "Role",
    stack: "Stack",
  },
} as const;

export const writeUpBlocks: readonly {
  key: ProjectWriteUpBlockKey;
  heading: string;
}[] = [
  { key: "problem", heading: "Problem" },
  { key: "approach", heading: "Approach" },
  { key: "decisions", heading: "Key decisions" },
  { key: "outcomes", heading: "Outcome" },
];
