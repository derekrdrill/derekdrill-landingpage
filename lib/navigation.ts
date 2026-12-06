import { getVisibleSections } from "@/lib/sections";
import type { NavItem } from "@/types/navigation";

export function getNavItems(): readonly NavItem[] {
  return getVisibleSections().map((section) => ({
    label: section.navLabel,
    href: `/#${section.id}`,
  }));
}
