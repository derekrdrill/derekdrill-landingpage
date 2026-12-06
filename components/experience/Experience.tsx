import { Section } from "@/components/section/Section";
import {
  experienceLabels,
  experienceRoles,
  experienceSection,
} from "@/lib/constants/experience";
import { isExperienceDraft, isExperienceVisible } from "@/lib/sections";
import { experienceStyles } from "@/lib/styles/experienceStyles";

import { EarlierRoles } from "./components/EarlierRoles";
import { ExperienceRoleEntry } from "./components/ExperienceRoleEntry";

export function Experience() {
  if (!isExperienceVisible()) return null;

  return (
    <Section id="experience" copy={experienceSection}>
      {isExperienceDraft() && (
        <p className={experienceStyles.draftNotice} role="note">
          {experienceLabels.draftNotice}
        </p>
      )}
      <div className={experienceStyles.list}>
        {experienceRoles.map((role) => (
          <ExperienceRoleEntry key={role.id} role={role} />
        ))}
      </div>
      <EarlierRoles />
    </Section>
  );
}
