import { experienceConfig } from "@/lib/constants/experience";
import { sectionOrder } from "@/lib/constants/sections";
import type { SectionId, SectionNavEntry } from "@/types/section";

export function isExperienceVisible(): boolean {
  if (experienceConfig.enabled) return true;
  return (
    experienceConfig.previewInDevelopment && process.env.NODE_ENV === "development"
  );
}

export function isExperienceDraft(): boolean {
  return !experienceConfig.enabled && isExperienceVisible();
}

function isSectionVisible(id: SectionId): boolean {
  return id === "experience" ? isExperienceVisible() : true;
}

export function getVisibleSections(): readonly SectionNavEntry[] {
  return sectionOrder.filter((section) => isSectionVisible(section.id));
}
