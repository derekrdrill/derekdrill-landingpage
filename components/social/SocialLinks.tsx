import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

import type { SocialId } from "@/types/social";
import { socialLinks } from "@/lib/constants/socials";
import { socialLinksStyles } from "@/lib/styles/socialStyles";

const iconById: Record<SocialId, IconDefinition> = {
  github: faGithub,
  linkedin: faLinkedinIn,
  email: faEnvelope,
};

type SocialLinksProps = {
  className?: string;
  omit?: readonly SocialId[];
};

export function SocialLinks({ className, omit = [] }: SocialLinksProps) {
  const links = socialLinks.filter((social) => !omit.includes(social.id));

  return (
    <ul className={className ?? socialLinksStyles.list}>
      {links.map((social) => {
        const isExternal = social.id !== "email";

        return (
          <li key={social.id}>
            <a
              href={social.href}
              className={socialLinksStyles.link}
              aria-label={social.label}
              title={social.label}
              {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <FontAwesomeIcon
                icon={iconById[social.id]}
                className={socialLinksStyles.icon}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
