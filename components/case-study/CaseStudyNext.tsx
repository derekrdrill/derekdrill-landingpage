import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import type { Project } from "@/types/project";
import { caseStudyCopy } from "@/lib/constants/caseStudy";
import { getCaseStudyHref } from "@/lib/projects";
import { caseStudyNextStyles } from "@/lib/styles/caseStudyStyles";

type CaseStudyNextProps = {
  project: Project;
};

export function CaseStudyNext({ project }: CaseStudyNextProps) {
  const href = getCaseStudyHref(project);
  if (!href) return null;

  return (
    <nav aria-label="Next case study" className={caseStudyNextStyles.wrapper}>
      <Link href={href} className={caseStudyNextStyles.link}>
        <span className={caseStudyNextStyles.label}>
          {caseStudyCopy.nextLabel}
        </span>
        <span className={caseStudyNextStyles.name}>
          {project.name}
          <FontAwesomeIcon icon={faArrowRight} className={caseStudyNextStyles.icon} />
        </span>
      </Link>
    </nav>
  );
}
