import type { SectionCopy, SectionId } from "@/types/section";
import { sectionHeaderStyles } from "@/lib/styles/sectionStyles";

type SectionHeaderProps = {
  id: SectionId;
  copy: SectionCopy;
};

export function SectionHeader({ id, copy }: SectionHeaderProps) {
  return (
    <div className={sectionHeaderStyles.wrapper}>
      <h2 id={`${id}-heading`} className={sectionHeaderStyles.title}>
        {copy.title}
      </h2>
      {copy.subtitle && (
        <p className={sectionHeaderStyles.subtitle}>{copy.subtitle}</p>
      )}
    </div>
  );
}
