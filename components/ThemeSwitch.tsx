"use client";

import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { MoonIcon, SunIcon } from "@/components/Icons";

export function ThemeSwitch() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();

  const label = theme === "dark" ? t("theme.toLight") : t("theme.toDark");

  return (
    <button type="button" className="icon-btn" onClick={toggle} title={label} aria-label={label}>
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
