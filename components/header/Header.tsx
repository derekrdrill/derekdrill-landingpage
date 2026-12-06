import { CommandMenu } from "@/components/command-menu/CommandMenu";
import { buildCommandItems } from "@/lib/commands";
import { headerStyles } from "@/lib/styles/headerStyles";

import { HeaderBrand } from "./components/HeaderBrand";
import { HeaderCtaButton } from "./components/HeaderCtaButton";
import { HeaderNav } from "./components/HeaderNav";
import { HeaderThemeToggle } from "./components/HeaderThemeToggle";

export function Header() {
  return (
    <header className={headerStyles.root}>
      <div className={headerStyles.inner}>
        <HeaderBrand />

        <div className={headerStyles.navWrapper}>
          <HeaderNav />
        </div>

        <div className={headerStyles.actions}>
          <CommandMenu items={buildCommandItems()} />
          <HeaderThemeToggle />
          <HeaderCtaButton />
        </div>
      </div>
    </header>
  );
}
