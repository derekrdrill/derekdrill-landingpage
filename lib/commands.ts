import { publicAssetExists } from "@/lib/assets";
import { commandMenuCopy } from "@/lib/constants/commandMenu";
import { siteConfig } from "@/lib/constants/site";
import { getAllProjects, getCaseStudyHref } from "@/lib/projects";
import { getVisibleSections } from "@/lib/sections";
import type { CommandItem } from "@/types/command";

export function buildCommandItems(): readonly CommandItem[] {
  const { groups, labels } = commandMenuCopy;
  const projects = getAllProjects();

  const sectionItems: CommandItem[] = [
    {
      id: "section-home",
      label: labels.home,
      group: groups.sections,
      action: { type: "navigate", href: "/" },
    },
    ...getVisibleSections().map((section) => ({
      id: `section-${section.id}`,
      label: section.navLabel,
      group: groups.sections,
      action: { type: "navigate" as const, href: `/#${section.id}` },
    })),
  ];

  const caseStudyItems: CommandItem[] = projects.flatMap((project) => {
    const href = getCaseStudyHref(project);
    if (!href) return [];
    return [
      {
        id: `case-study-${project.slug}`,
        label: project.name,
        group: groups.caseStudies,
        hint: project.title,
        keywords: project.tags,
        action: { type: "navigate", href },
      },
    ];
  });

  const liveSiteItems: CommandItem[] = projects.flatMap((project) => {
    const live = project.links.find((link) => link.type === "live");
    if (!live) return [];
    return [
      {
        id: `live-${project.slug}`,
        label: `${project.name} live site`,
        group: groups.liveSites,
        hint: new URL(live.href).hostname,
        action: { type: "navigate", href: live.href, external: true },
      },
    ];
  });

  const docsItems: CommandItem[] = projects.flatMap((project) => {
    const docs = project.links.find((link) => link.type === "docs");
    if (!docs) return [];
    return [
      {
        id: `docs-${project.slug}`,
        label: `${project.name} docs`,
        group: groups.docs,
        keywords: ["documentation", "guide", "architecture"],
        action: { type: "navigate", href: docs.href, external: true },
      },
    ];
  });

  const actionItems: CommandItem[] = [
    {
      id: "action-theme",
      label: labels.toggleTheme,
      group: groups.actions,
      keywords: ["dark", "light", "mode"],
      action: { type: "toggle-theme" },
    },
    {
      id: "action-copy-email",
      label: labels.copyEmail,
      group: groups.actions,
      hint: siteConfig.email,
      keywords: ["contact", "mail"],
      action: { type: "copy", value: siteConfig.email },
    },
    ...(publicAssetExists(siteConfig.resume.href)
      ? [
          {
            id: "action-resume",
            label: labels.resume,
            group: groups.actions,
            keywords: ["cv", "resume"],
            action: {
              type: "navigate" as const,
              href: siteConfig.resume.href,
              external: true,
            },
          },
        ]
      : []),
    {
      id: "action-github",
      label: labels.github,
      group: groups.actions,
      keywords: ["code", "source"],
      action: { type: "navigate", href: siteConfig.socials.github, external: true },
    },
    {
      id: "action-linkedin",
      label: labels.linkedin,
      group: groups.actions,
      action: { type: "navigate", href: siteConfig.socials.linkedin, external: true },
    },
  ];

  return [...sectionItems, ...caseStudyItems, ...liveSiteItems, ...docsItems, ...actionItems];
}
