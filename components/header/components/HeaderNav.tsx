import { getNavItems } from "@/lib/navigation";
import { headerNavStyles } from "@/lib/styles/headerStyles";

import { HeaderNavLink } from "./HeaderNavLink";

export function HeaderNav() {
  return (
    <nav aria-label="Primary">
      <ul className={headerNavStyles.list}>
        {getNavItems().map((item) => (
          <li key={item.href}>
            <HeaderNavLink item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
