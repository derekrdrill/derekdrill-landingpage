import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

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
            <FontAwesomeIcon icon={faEnvelope} className={contactStyles.emailIcon} />
            {siteConfig.email}
          </a>
          <SocialLinks className={contactStyles.socials} omit={["email"]} />
        </div>
        <ContactScheduler />
      </div>
    </Section>
  );
}
