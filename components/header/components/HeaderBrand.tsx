import Link from "next/link";

import { siteConfig } from "@/lib/constants/site";
import { headerBrandStyles } from "@/lib/styles/headerStyles";

export function HeaderBrand() {
  return (
    <Link
      href="/"
      className={headerBrandStyles.link}
      aria-label={`${siteConfig.name}, home`}
    >
      <span className={headerBrandStyles.monogram} aria-hidden="true">
        {siteConfig.brand.monogram}
      </span>
      <span className={headerBrandStyles.name}>
        <span className={headerBrandStyles.first}>{siteConfig.brand.first}</span>
        <span className={headerBrandStyles.last}>{siteConfig.brand.last}</span>
      </span>
    </Link>
  );
}
