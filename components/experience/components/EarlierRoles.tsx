import { earlierRoles, experienceLabels } from "@/lib/constants/experience";
import { earlierRolesStyles } from "@/lib/styles/experienceStyles";

const headingId = "experience-earlier";

export function EarlierRoles() {
  if (earlierRoles.length === 0) return null;

  return (
    <div className={earlierRolesStyles.wrapper}>
      <h3 id={headingId} className={earlierRolesStyles.heading}>
        {experienceLabels.earlier}
      </h3>
      <ul className={earlierRolesStyles.list} aria-labelledby={headingId}>
        {earlierRoles.map((role) => (
          <li key={`${role.company}-${role.period}`} className={earlierRolesStyles.item}>
            <span className={earlierRolesStyles.role}>{role.title}</span>
            <span className={earlierRolesStyles.company}>{role.company}</span>
            <span className={earlierRolesStyles.period}>{role.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
