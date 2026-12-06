import type { Project } from "@/types/project";
import { caseStudyCopy } from "@/lib/constants/caseStudy";
import { caseStudyFactsStyles } from "@/lib/styles/caseStudyStyles";

type CaseStudyFactsProps = {
  project: Project;
};

export function CaseStudyFacts({ project }: CaseStudyFactsProps) {
  const facts = [
    { term: caseStudyCopy.facts.year, value: project.year },
    { term: caseStudyCopy.facts.role, value: project.role },
    { term: caseStudyCopy.facts.stack, value: project.tags.join(", ") },
  ];

  return (
    <dl className={caseStudyFactsStyles.list}>
      {facts.map((fact) => (
        <div key={fact.term} className={caseStudyFactsStyles.item}>
          <dt className={caseStudyFactsStyles.term}>{fact.term}</dt>
          <dd className={caseStudyFactsStyles.value}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
