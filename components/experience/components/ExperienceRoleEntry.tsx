import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import type { ExperienceRole } from "@/types/experience";
import { experienceLabels } from "@/lib/constants/experience";
import { experienceRoleStyles } from "@/lib/styles/experienceStyles";

type ExperienceRoleEntryProps = {
  role: ExperienceRole;
};

export function ExperienceRoleEntry({ role }: ExperienceRoleEntryProps) {
  const headingId = `experience-${role.id}`;

  return (
    <article className={experienceRoleStyles.entry} aria-labelledby={headingId}>
      <div className={experienceRoleStyles.aside}>
        <p className={experienceRoleStyles.period}>{role.period}</p>
        <h3 id={headingId} className={experienceRoleStyles.title}>
          {role.title}
        </h3>
        <p className={experienceRoleStyles.company}>{role.company}</p>
      </div>

      <div className={experienceRoleStyles.body}>
        <p className={experienceRoleStyles.summary}>{role.summary}</p>

        <ul className={experienceRoleStyles.highlights}>
          {role.highlights.map((highlight) => (
            <li key={highlight.title} className={experienceRoleStyles.highlight}>
              <div className={experienceRoleStyles.highlightHeader}>
                <h4 className={experienceRoleStyles.highlightTitle}>{highlight.title}</h4>
                {highlight.status && (
                  <span className={experienceRoleStyles.highlightStatus}>
                    {highlight.status}
                  </span>
                )}
              </div>
              <p className={experienceRoleStyles.highlightText}>{highlight.description}</p>
              {highlight.link && (
                <a
                  href={highlight.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={experienceRoleStyles.highlightLink}
                  aria-label={`${highlight.title}: ${highlight.link.label} (opens in a new tab)`}
                >
                  {highlight.link.label}
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className={experienceRoleStyles.highlightLinkIcon}
                  />
                </a>
              )}
            </li>
          ))}
        </ul>

        {role.outcomes && role.outcomes.length > 0 && (
          <dl className={experienceRoleStyles.outcomes} aria-label={experienceLabels.outcomes}>
            {role.outcomes.map((outcome) => (
              <div key={outcome.label} className={experienceRoleStyles.outcome}>
                <dt className={experienceRoleStyles.outcomeLabel}>{outcome.label}</dt>
                <dd className={experienceRoleStyles.outcomeMetric}>{outcome.metric}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
