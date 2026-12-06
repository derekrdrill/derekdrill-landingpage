import { Section } from "@/components/section/Section";
import { moreWorkHeading, workSection } from "@/lib/constants/projects";
import { getFeaturedProjects, getMoreProjects } from "@/lib/projects";
import { workStyles } from "@/lib/styles/projectStyles";

import { WorkCompactCard } from "./components/WorkCompactCard";
import { WorkFeaturedCard } from "./components/WorkFeaturedCard";

export function Work() {
  const featuredProjects = getFeaturedProjects();
  const moreProjects = getMoreProjects();

  return (
    <Section id="work" copy={workSection}>
      <div className={workStyles.featuredList}>
        {featuredProjects.map((project) => (
          <WorkFeaturedCard key={project.slug} project={project} />
        ))}
      </div>

      {moreProjects.length > 0 && (
        <div className={workStyles.moreWrapper}>
          <h3 className={workStyles.moreHeading}>{moreWorkHeading}</h3>
          <div className={workStyles.moreGrid}>
            {moreProjects.map((project) => (
              <WorkCompactCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
