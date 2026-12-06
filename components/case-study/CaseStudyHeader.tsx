import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import type { Project } from "@/types/project";
import { WorkLinks } from "@/components/work/components/WorkLinks";
import { caseStudyCopy } from "@/lib/constants/caseStudy";
import { caseStudyStyles } from "@/lib/styles/caseStudyStyles";

import { CaseStudyFacts } from "./CaseStudyFacts";

type CaseStudyHeaderProps = {
  project: Project;
};

export function CaseStudyHeader({ project }: CaseStudyHeaderProps) {
  return (
    <header className={caseStudyStyles.header}>
      <Link href="/#work" className={caseStudyStyles.back}>
        <FontAwesomeIcon icon={faArrowLeft} />
        {caseStudyCopy.backLabel}
      </Link>
      <h1 className={caseStudyStyles.title}>{project.name}</h1>
      <p className={caseStudyStyles.summary}>{project.summary}</p>
      <WorkLinks project={project} showCaseStudy={false} />
      <CaseStudyFacts project={project} />
    </header>
  );
}
