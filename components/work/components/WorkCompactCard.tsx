import type { Project } from "@/types/project";
import { compactCardStyles } from "@/lib/styles/projectStyles";

import { WorkLinks } from "./WorkLinks";
import { WorkMedia } from "./WorkMedia";
import { WorkTags } from "./WorkTags";

type WorkCompactCardProps = {
  project: Project;
};

export function WorkCompactCard({ project }: WorkCompactCardProps) {
  return (
    <article
      className={compactCardStyles.card}
      aria-labelledby={`project-${project.slug}`}
    >
      <WorkMedia
        project={project}
        sizes="(min-width: 640px) 460px, 100vw"
      />
      <div className={compactCardStyles.body}>
        <h3 id={`project-${project.slug}`} className={compactCardStyles.name}>
          {project.name}
        </h3>
        <p className={compactCardStyles.summary}>{project.summary}</p>
      </div>
      <WorkTags tags={project.tags} />
      <WorkLinks project={project} />
    </article>
  );
}
