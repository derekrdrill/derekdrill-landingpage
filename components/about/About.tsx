import { Section } from "@/components/section/Section";
import {
  aboutParagraphs,
  aboutSection,
  lookingForHeading,
  lookingForItems,
} from "@/lib/constants/about";
import { aboutStyles } from "@/lib/styles/aboutStyles";

import { AboutPortrait } from "./components/AboutPortrait";
import { AboutStack } from "./components/AboutStack";

export function About() {
  return (
    <Section id="about" copy={aboutSection}>
      <div className={aboutStyles.layout}>
        <AboutPortrait />
        <div className={aboutStyles.textColumn}>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className={aboutStyles.paragraph}>
              {paragraph}
            </p>
          ))}
          <div className={aboutStyles.lookingFor}>
            <h3 className={aboutStyles.lookingForHeading}>{lookingForHeading}</h3>
            <ul className={aboutStyles.lookingForList}>
              {lookingForItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <AboutStack />
    </Section>
  );
}
