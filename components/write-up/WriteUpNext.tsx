import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import type { Project } from "@/types/project";
import { writeUpCopy } from "@/lib/constants/writeUp";
import { getWriteUpHref } from "@/lib/projects";
import { writeUpNextStyles } from "@/lib/styles/writeUpStyles";

type WriteUpNextProps = {
  project: Project;
};

export function WriteUpNext({ project }: WriteUpNextProps) {
  const href = getWriteUpHref(project);
  if (!href) return null;

  return (
    <nav aria-label={writeUpCopy.nextLabel} className={writeUpNextStyles.wrapper}>
      <Link href={href} className={writeUpNextStyles.link}>
        <span className={writeUpNextStyles.label}>{writeUpCopy.nextLabel}</span>
        <span className={writeUpNextStyles.name}>
          {project.name}
          <FontAwesomeIcon icon={faArrowRight} className={writeUpNextStyles.icon} />
        </span>
      </Link>
    </nav>
  );
}
