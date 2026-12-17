import Image from "next/image";

import { publicAssetExists } from "@/lib/assets";
import { siteConfig } from "@/lib/constants/site";
import { aboutPortraitStyles } from "@/lib/styles/aboutStyles";

export function AboutPortrait() {
  const { headshot, brand } = siteConfig;
  const hasHeadshot = publicAssetExists(headshot.src);

  return (
    <figure className={aboutPortraitStyles.figure}>
      <div className={aboutPortraitStyles.frame}>
        {hasHeadshot ? (
          <Image
            src={headshot.src}
            alt={headshot.alt}
            fill
            sizes="176px"
            className={aboutPortraitStyles.photo}
          />
        ) : (
          <span className={aboutPortraitStyles.monogram} aria-hidden="true">
            {brand.monogram}
          </span>
        )}
      </div>
    </figure>
  );
}