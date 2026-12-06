import { Section } from "@/components/section/Section";
import { SocialLinks } from "@/components/social/SocialLinks";
import { contactSection } from "@/lib/constants/contact";
import { siteConfig } from "@/lib/constants/site";
import { contactStyles } from "@/lib/styles/contactStyles";

import { ContactScheduler } from "./components/ContactScheduler";

export function Contact() {
  return (
    <Section id="contact" copy={contactSection}>
      <div className={contactStyles.layout}>
        <div className={contactStyles.row}>
          <a href={`mailto:${siteConfig.email}`} className={contactStyles.email}>
            {siteConfig.email}
          </a>
          <SocialLinks />
        </div>
        <ContactScheduler />
      </div>
    </Section>
  );
}
