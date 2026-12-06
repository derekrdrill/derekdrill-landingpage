import { SocialLinks } from "@/components/social/SocialLinks";
import { publicAssetExists } from "@/lib/assets";
import { heroActions } from "@/lib/constants/hero";
import { heroActionsStyles } from "@/lib/styles/heroStyles";

import { HeroButton } from "./HeroButton";

export function HeroActions() {
  const visibleActions = heroActions.filter(
    (action) => !action.requiresAsset || publicAssetExists(action.requiresAsset),
  );

  return (
    <div className={heroActionsStyles.wrapper}>
      {visibleActions.map((action) => (
        <HeroButton key={action.href} action={action} />
      ))}
      <SocialLinks />
    </div>
  );
}
