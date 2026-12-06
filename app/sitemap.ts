import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants/site";
import { getCaseStudyProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...getCaseStudyProjects().map((project) => ({
      url: `${siteConfig.url}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
