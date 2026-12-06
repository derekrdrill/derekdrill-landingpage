import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import { InlineCopy } from "@/components/copy/InlineCopy";
import type { ProjectWriteUp } from "@/types/project";
import { writeUpBlocks, writeUpCopy } from "@/lib/constants/writeUp";
import { writeUpBodyStyles } from "@/lib/styles/writeUpStyles";

type WriteUpBodyProps = {
  writeUp: ProjectWriteUp;
};

const docsHeadingId = "write-up-docs";

export function WriteUpBody({ writeUp }: WriteUpBodyProps) {
  const docs = writeUp.docs ?? [];

  return (
    <div className={writeUpBodyStyles.wrapper}>
      {writeUpBlocks.map((block) => {
        const value = writeUp[block.key];
        const headingId = `write-up-${block.key}`;

        return (
          <section
            key={block.key}
            className={writeUpBodyStyles.block}
            aria-labelledby={headingId}
          >
            <h2 id={headingId} className={writeUpBodyStyles.heading}>
              {block.heading}
            </h2>
            {typeof value === "string" ? (
              <p className={writeUpBodyStyles.paragraph}>
                <InlineCopy>{value}</InlineCopy>
              </p>
            ) : (
              <ul className={writeUpBodyStyles.list}>
                {value.map((item) => (
                  <li key={item}>
                    <InlineCopy>{item}</InlineCopy>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      {docs.length > 0 && (
        <section className={writeUpBodyStyles.block} aria-labelledby={docsHeadingId}>
          <h2 id={docsHeadingId} className={writeUpBodyStyles.heading}>
            {writeUpCopy.docsHeading}
          </h2>
          <ul className={writeUpBodyStyles.docsList}>
            {docs.map((doc) => (
              <li key={doc.href}>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={writeUpBodyStyles.docsLink}
                  aria-label={`${doc.title} (opens in a new tab)`}
                >
                  <span className={writeUpBodyStyles.docsTitle}>
                    {doc.title}
                    <FontAwesomeIcon
                      icon={faArrowUpRightFromSquare}
                      className={writeUpBodyStyles.docsIcon}
                    />
                  </span>
                  <span className={writeUpBodyStyles.docsDescription}>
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
