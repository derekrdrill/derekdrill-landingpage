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

export function getWriteUpProjects(): readonly Project[] {
  return getAllProjects().filter((project) => project.writeUp);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getWriteUpHref(project: Project): string | undefined {
  return project.writeUp ? `/work/${project.slug}` : undefined;
}

export function getNextWriteUp(slug: string): Project | undefined {
  const writeUps = getWriteUpProjects();
  if (writeUps.length < 2) return undefined;

  const index = writeUps.findIndex((project) => project.slug === slug);
  return writeUps[(index + 1) % writeUps.length];
}
