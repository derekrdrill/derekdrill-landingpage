import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import type { Project } from "@/types/project";
import { writeUpCopy } from "@/lib/constants/writeUp";
import { getWriteUpHref } from "@/lib/projects";
import { projectLinksStyles } from "@/lib/styles/projectStyles";

import { WorkLinkItem } from "./WorkLinkItem";

type WorkLinksProps = {
  project: Project;
  showWriteUp?: boolean;
};

export function WorkLinks({ project, showWriteUp = true }: WorkLinksProps) {
  const writeUpHref = showWriteUp ? getWriteUpHref(project) : undefined;

  return (
    <div className={projectLinksStyles.list}>
      {writeUpHref && (
        <Link
          href={writeUpHref}
          className={projectLinksStyles.primary}
          aria-label={`${project.name} ${writeUpCopy.writeUpLabel.toLowerCase()}`}
        >
          {writeUpCopy.writeUpLabel}
          <FontAwesomeIcon icon={faArrowRight} className={projectLinksStyles.icon} />
        </Link>
      )}
      {project.links.map((link) => (
        <WorkLinkItem key={link.href} link={link} projectName={project.name} />
      ))}
    </div>
  );
}
