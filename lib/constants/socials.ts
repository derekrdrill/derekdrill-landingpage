import type { SocialLink } from "@/types/social";

import { siteConfig } from "./site";

export const socialLinks: readonly SocialLink[] = [
  { id: "github", label: "GitHub", href: siteConfig.socials.github },
  { id: "linkedin", label: "LinkedIn", href: siteConfig.socials.linkedin },
  { id: "email", label: "Email", href: `mailto:${siteConfig.email}` },
];
