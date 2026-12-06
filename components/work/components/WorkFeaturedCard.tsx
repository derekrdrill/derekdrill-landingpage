import type { Project } from "@/types/project";
import { featuredCardStyles } from "@/lib/styles/projectStyles";

import { WorkLinks } from "./WorkLinks";
import { WorkMedia } from "./WorkMedia";
import { WorkTags } from "./WorkTags";

type WorkFeaturedCardProps = {
  project: Project;
};

export function WorkFeaturedCard({ project }: WorkFeaturedCardProps) {
  return (
    <article
      className={featuredCardStyles.card}
      aria-labelledby={`project-${project.slug}`}
    >
      <WorkMedia project={project} sizes="(min-width: 768px) 460px, 100vw" />

      <div className={featuredCardStyles.content}>
        <h3 id={`project-${project.slug}`} className={featuredCardStyles.name}>
          {project.name}
        </h3>
        <p className={featuredCardStyles.summary}>{project.summary}</p>
        <WorkTags tags={project.tags} />
        <WorkLinks project={project} />
      </div>
    </article>
  );
}
