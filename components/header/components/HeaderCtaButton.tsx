import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import { publicAssetExists } from "@/lib/assets";
import { siteConfig } from "@/lib/constants/site";
import { headerCtaButtonStyles } from "@/lib/styles/headerStyles";

export function HeaderCtaButton() {
  const hasResume = publicAssetExists(siteConfig.resume.href);

  if (!hasResume) {
    return (
      <Link href="/#contact" className={headerCtaButtonStyles.link}>
        Get in touch
        <FontAwesomeIcon icon={faArrowRight} className={headerCtaButtonStyles.icon} />
      </Link>
    );
  }

  return (
    <a
      href={siteConfig.resume.href}
      target="_blank"
      rel="noopener noreferrer"
      className={headerCtaButtonStyles.link}
    >
      {siteConfig.resume.label}
      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className={headerCtaButtonStyles.icon} />
    </a>
  );
}
