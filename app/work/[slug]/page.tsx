import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { WriteUpBody } from "@/components/write-up/WriteUpBody";
import { WriteUpHeader } from "@/components/write-up/WriteUpHeader";
import { WriteUpNext } from "@/components/write-up/WriteUpNext";
import { WorkMedia } from "@/components/work/components/WorkMedia";
import {
  getNextWriteUp,
  getProjectBySlug,
  getWriteUpProjects,
} from "@/lib/projects";
import { writeUpStyles } from "@/lib/styles/writeUpStyles";

export const dynamicParams = false;

export function generateStaticParams() {
  return getWriteUpProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project?.writeUp) return {};

  const title = project.name;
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

export default async function WriteUpPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project?.writeUp) notFound();

  const nextProject = getNextWriteUp(project.slug);

  return (
    <main id="main" className={writeUpStyles.main}>
      <article className={writeUpStyles.container}>
        <WriteUpHeader project={project} />
        <div className={writeUpStyles.media}>
          <WorkMedia
            project={project}
            sizes="(min-width: 768px) 704px, 100vw"
            eager
            linked={false}
          />
        </div>
        <WriteUpBody writeUp={project.writeUp} />
        {nextProject && <WriteUpNext project={nextProject} />}
      </article>
    </main>
  );
}
