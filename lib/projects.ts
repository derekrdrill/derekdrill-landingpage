import { projects } from "@/lib/constants/projects";
import type { Project } from "@/types/project";

const byOrder = (a: Project, b: Project) => a.order - b.order;

export function getAllProjects(): readonly Project[] {
  return [...projects].sort(byOrder);
}

export function getFeaturedProjects(): readonly Project[] {
  return getAllProjects().filter((project) => project.featured);
}

export function getMoreProjects(): readonly Project[] {
  return getAllProjects().filter((project) => !project.featured);
}

export function getCaseStudyProjects(): readonly Project[] {
  return getAllProjects().filter((project) => project.caseStudy);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getCaseStudyHref(project: Project): string | undefined {
  return project.caseStudy ? `/work/${project.slug}` : undefined;
}

export function getNextCaseStudy(slug: string): Project | undefined {
  const caseStudies = getCaseStudyProjects();
  if (caseStudies.length < 2) return undefined;

  const index = caseStudies.findIndex((project) => project.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}
