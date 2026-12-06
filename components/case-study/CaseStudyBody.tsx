import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import type { ProjectCaseStudy } from "@/types/project";
import { caseStudyBlocks, caseStudyCopy } from "@/lib/constants/caseStudy";
import { caseStudyBodyStyles } from "@/lib/styles/caseStudyStyles";

type CaseStudyBodyProps = {
  caseStudy: ProjectCaseStudy;
};

const docsHeadingId = "case-study-docs";

export function CaseStudyBody({ caseStudy }: CaseStudyBodyProps) {
  const docs = caseStudy.docs ?? [];

  return (
    <div className={caseStudyBodyStyles.wrapper}>
      {caseStudyBlocks.map((block) => {
        const value = caseStudy[block.key];
        const headingId = `case-study-${block.key}`;

        return (
          <section
            key={block.key}
            className={caseStudyBodyStyles.block}
            aria-labelledby={headingId}
          >
            <h2 id={headingId} className={caseStudyBodyStyles.heading}>
              {block.heading}
            </h2>
            {typeof value === "string" ? (
              <p className={caseStudyBodyStyles.paragraph}>{value}</p>
            ) : (
              <ul className={caseStudyBodyStyles.list}>
                {value.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      {docs.length > 0 && (
        <section className={caseStudyBodyStyles.block} aria-labelledby={docsHeadingId}>
          <h2 id={docsHeadingId} className={caseStudyBodyStyles.heading}>
            {caseStudyCopy.docsHeading}
          </h2>
          <ul className={caseStudyBodyStyles.docsList}>
            {docs.map((doc) => (
              <li key={doc.href}>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={caseStudyBodyStyles.docsLink}
                  aria-label={`${doc.title} (opens in a new tab)`}
                >
                  <span className={caseStudyBodyStyles.docsTitle}>
                    {doc.title}
                    <FontAwesomeIcon
                      icon={faArrowUpRightFromSquare}
                      className={caseStudyBodyStyles.docsIcon}
                    />
                  </span>
                  <span className={caseStudyBodyStyles.docsDescription}>
                    {doc.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
