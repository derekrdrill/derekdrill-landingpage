import { Section } from "@/components/section/Section";
import { aboutParagraphs, aboutSection } from "@/lib/constants/about";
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
        </div>
      </div>
      <AboutStack />
    </Section>
  );
}
