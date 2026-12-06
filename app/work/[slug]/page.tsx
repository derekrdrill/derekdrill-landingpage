import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyBody } from "@/components/case-study/CaseStudyBody";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { CaseStudyNext } from "@/components/case-study/CaseStudyNext";
import { WorkMedia } from "@/components/work/components/WorkMedia";
import {
  getCaseStudyProjects,
  getNextCaseStudy,
  getProjectBySlug,
} from "@/lib/projects";
import { caseStudyStyles } from "@/lib/styles/caseStudyStyles";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudyProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project?.caseStudy) return {};

  const title = `${project.name} case study`;
  const images = [{ url: project.media.src, alt: project.media.alt }];

  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/work/${project.slug}`,
      title,
      description: project.summary,
      images,
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images },
  };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project?.caseStudy) notFound();

  const nextProject = getNextCaseStudy(project.slug);

  return (
    <main id="main" className={caseStudyStyles.main}>
      <article className={caseStudyStyles.container}>
        <CaseStudyHeader project={project} />
        <div className={caseStudyStyles.media}>
          <WorkMedia
            project={project}
            sizes="(min-width: 768px) 704px, 100vw"
            eager
            linked={false}
          />
        </div>
        <CaseStudyBody caseStudy={project.caseStudy} />
        {nextProject && <CaseStudyNext project={nextProject} />}
      </article>
    </main>
  );
}
