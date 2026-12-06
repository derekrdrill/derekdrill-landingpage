import Link from "next/link";

import type { NavItem } from "@/types/navigation";

import { headerNavLinkStyles } from "@/lib/styles/headerStyles";

type HeaderNavLinkProps = {
  item: NavItem;
};

export function HeaderNavLink({ item }: HeaderNavLinkProps) {
  return (
    <Link href={item.href} className={headerNavLinkStyles.link}>
      {item.label}
    </Link>
  );
}
