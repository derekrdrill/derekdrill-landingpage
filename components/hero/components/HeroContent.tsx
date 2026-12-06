import { heroContent } from "@/lib/constants/hero";
import { heroContentStyles } from "@/lib/styles/heroStyles";

import { HeroActions } from "./HeroActions";

export function HeroContent() {
  const { availability, greeting, heading, role, description } = heroContent;

  return (
    <div className={heroContentStyles.wrapper}>
      <p className={heroContentStyles.availability}>
        <span className={heroContentStyles.availabilityDot} aria-hidden="true" />
        {availability}
      </p>
      <p className={heroContentStyles.greeting}>{greeting}</p>
      <h1 id="hero-heading" className={heroContentStyles.heading}>
        {heading}
      </h1>
      <p className={heroContentStyles.role}>{role}</p>
      <p className={heroContentStyles.description}>{description}</p>
      <HeroActions />
    </div>
  );
}
