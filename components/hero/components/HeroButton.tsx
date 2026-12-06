import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import type { HeroAction } from "@/types/hero";
import { heroButtonStyles } from "@/lib/styles/heroStyles";

type HeroButtonProps = {
  action: HeroAction;
};

export function HeroButton({ action }: HeroButtonProps) {
  const className = `${heroButtonStyles.base} ${heroButtonStyles.variant[action.variant]}`;
  const icon = action.external ? faArrowUpRightFromSquare : faArrowRight;

  return (
    <a
      href={action.href}
      className={className}
      {...(action.external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {action.label}
      <FontAwesomeIcon icon={icon} className={heroButtonStyles.icon} />
    </a>
  );
}
