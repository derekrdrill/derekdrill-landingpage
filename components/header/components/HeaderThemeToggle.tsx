"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

import { useTheme } from "@/lib/hooks/useTheme";
import { headerIconButtonStyles } from "@/lib/styles/headerStyles";

export function HeaderThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={headerIconButtonStyles.button}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
    >
      <FontAwesomeIcon
        icon={theme === "dark" ? faSun : faMoon}
        className={headerIconButtonStyles.icon}
      />
    </button>
  );
}
