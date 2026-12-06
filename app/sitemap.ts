import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants/site";
import { getWriteUpProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...getWriteUpProjects().map((project) => ({
      url: `${siteConfig.url}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
