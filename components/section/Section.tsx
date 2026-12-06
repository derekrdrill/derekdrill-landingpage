import type { SectionCopy, SectionId } from "@/types/section";
import { sectionStyles } from "@/lib/styles/sectionStyles";

import { SectionHeader } from "./SectionHeader";

type SectionProps = {
  id: SectionId;
  copy: SectionCopy;
  children: React.ReactNode;
};

export function Section({ id, copy, children }: SectionProps) {
  return (
    <section
      id={id}
      className={sectionStyles.section}
      aria-labelledby={`${id}-heading`}
    >
      <div className={sectionStyles.container}>
        <SectionHeader id={id} copy={copy} />
        <div className={sectionStyles.body}>{children}</div>
      </div>
    </section>
  );
}
