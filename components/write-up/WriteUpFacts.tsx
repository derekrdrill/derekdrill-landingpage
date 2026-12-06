import type { Project } from "@/types/project";
import { writeUpCopy } from "@/lib/constants/writeUp";
import { writeUpFactsStyles } from "@/lib/styles/writeUpStyles";

type WriteUpFactsProps = {
  project: Project;
};

export function WriteUpFacts({ project }: WriteUpFactsProps) {
  const facts = [
    { term: writeUpCopy.facts.year, value: project.year },
    { term: writeUpCopy.facts.role, value: project.role },
    { term: writeUpCopy.facts.stack, value: project.tags.join(", ") },
  ];

  return (
    <dl className={writeUpFactsStyles.list}>
      {facts.map((fact) => (
        <div key={fact.term} className={writeUpFactsStyles.item}>
          <dt className={writeUpFactsStyles.term}>{fact.term}</dt>
          <dd className={writeUpFactsStyles.value}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
