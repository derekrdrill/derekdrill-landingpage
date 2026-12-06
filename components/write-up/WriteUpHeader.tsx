import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import type { Project } from "@/types/project";
import { InlineCopy } from "@/components/copy/InlineCopy";
import { WorkLinks } from "@/components/work/components/WorkLinks";
import { writeUpCopy } from "@/lib/constants/writeUp";
import { writeUpStyles } from "@/lib/styles/writeUpStyles";

import { WriteUpFacts } from "./WriteUpFacts";

type WriteUpHeaderProps = {
  project: Project;
};

export function WriteUpHeader({ project }: WriteUpHeaderProps) {
  return (
    <header className={writeUpStyles.header}>
      <Link href="/#work" className={writeUpStyles.back}>
        <FontAwesomeIcon icon={faArrowLeft} />
        {writeUpCopy.backLabel}
      </Link>
      <h1 className={writeUpStyles.title}>{project.name}</h1>
      <p className={writeUpStyles.summary}>
        <InlineCopy>{project.summary}</InlineCopy>
      </p>
      <WorkLinks project={project} showWriteUp={false} />
      <WriteUpFacts project={project} />
    </header>
  );
}
