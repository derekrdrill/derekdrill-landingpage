import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import type { Project } from "@/types/project";
import { getCaseStudyHref } from "@/lib/projects";
import { projectLinksStyles } from "@/lib/styles/projectStyles";

import { WorkLinkItem } from "./WorkLinkItem";

type WorkLinksProps = {
  project: Project;
  showCaseStudy?: boolean;
};

export function WorkLinks({ project, showCaseStudy = true }: WorkLinksProps) {
  const caseStudyHref = showCaseStudy ? getCaseStudyHref(project) : undefined;

  return (
    <div className={projectLinksStyles.list}>
      {caseStudyHref && (
        <Link
          href={caseStudyHref}
          className={projectLinksStyles.primary}
          aria-label={`${project.name} case study`}
        >
          Case study
          <FontAwesomeIcon icon={faArrowRight} className={projectLinksStyles.icon} />
        </Link>
      )}
      {project.links.map((link) => (
        <WorkLinkItem key={link.href} link={link} projectName={project.name} />
      ))}
    </div>
  );
}
