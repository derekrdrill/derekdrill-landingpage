import { stackGroups, stackHeading } from "@/lib/constants/about";
import { stackStyles } from "@/lib/styles/aboutStyles";

export function AboutStack() {
  return (
    <div className={stackStyles.wrapper}>
      <h3 className={stackStyles.heading}>{stackHeading}</h3>
      <div className={stackStyles.grid}>
        {stackGroups.map((group) => (
          <div key={group.id} className={stackStyles.group}>
            <h4 className={stackStyles.groupLabel}>{group.label}</h4>
            <ul className={stackStyles.list}>
              {group.items.map((item) => (
                <li key={item} className={stackStyles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
