import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types/project";
import { getCaseStudyHref } from "@/lib/projects";
import { projectMediaStyles } from "@/lib/styles/projectStyles";

import { WorkVideo } from "./WorkVideo";

type WorkMediaProps = {
  project: Project;
  sizes: string;
  eager?: boolean;
  linked?: boolean;
};

export function WorkMedia({
  project,
  sizes,
  eager = false,
  linked = true,
}: WorkMediaProps) {
  const { media } = project;
  const caseStudyHref = getCaseStudyHref(project);
  const liveHref = project.links.find((link) => link.type === "live")?.href;

  const content =
    media.type === "video" ? (
      <WorkVideo
        src={media.src}
        poster={media.poster}
        label={media.alt}
        width={media.width}
        height={media.height}
        className={projectMediaStyles.media}
      />
    ) : (
      <Image
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className={projectMediaStyles.media}
      />
    );

  if (!linked) {
    return <div className={projectMediaStyles.frame}>{content}</div>;
  }

  if (caseStudyHref) {
    return (
      <Link
        href={caseStudyHref}
        className={projectMediaStyles.frame}
        aria-hidden="true"
        tabIndex={-1}
      >
        {content}
      </Link>
    );
  }

  if (liveHref) {
    return (
      <a
        href={liveHref}
        target="_blank"
        rel="noopener noreferrer"
        className={projectMediaStyles.frame}
        aria-hidden="true"
        tabIndex={-1}
      >
        {content}
      </a>
    );
  }

  return <div className={projectMediaStyles.frame}>{content}</div>;
}
