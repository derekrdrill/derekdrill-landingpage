import Image from "next/image";
import Link from "next/link";

import { getCaseStudyHref, getFeaturedProjects } from "@/lib/projects";
import { heroShotStyles, heroVisualStyles } from "@/lib/styles/heroVisualStyles";

export function HeroVisual() {
  const shots = getFeaturedProjects().slice(0, heroShotStyles.positions.length);
  if (shots.length === 0) return null;

  return (
    <div className={heroVisualStyles.wrapper}>
      <div className={heroVisualStyles.stage}>
        {shots.map((project, index) => {
          const { media } = project;

          return (
            <Link
              key={project.slug}
              href={getCaseStudyHref(project) ?? "#work"}
              className={`${heroShotStyles.link} ${heroShotStyles.positions[index]}`}
              aria-hidden="true"
              tabIndex={-1}
            >
              <Image
                src={media.type === "video" ? media.poster : media.src}
                alt=""
                width={media.width}
                height={media.height}
                sizes="(min-width: 1024px) 420px, 85vw"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className={heroShotStyles.image}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
