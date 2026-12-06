import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faBookOpen } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

import type { ProjectLink, ProjectLinkType } from "@/types/project";
import { projectLinksStyles } from "@/lib/styles/projectStyles";

type WorkLinkItemProps = {
  link: ProjectLink;
  projectName: string;
};

const iconByType: Record<ProjectLinkType, IconDefinition> = {
  live: faArrowUpRightFromSquare,
  source: faGithub,
  docs: faBookOpen,
};

const labelByType: Record<ProjectLinkType, string> = {
  live: "Live site",
  source: "Source",
  docs: "Docs",
};

export function WorkLinkItem({ link, projectName }: WorkLinkItemProps) {
  const label = link.label ?? labelByType[link.type];

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={projectLinksStyles.link}
      aria-label={`${projectName}: ${label} (opens in a new tab)`}
    >
      <FontAwesomeIcon icon={iconByType[link.type]} />
      {label}
    </a>
  );
}
