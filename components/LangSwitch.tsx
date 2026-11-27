"use client";

import { LANGS, useI18n, type Lang } from "@/lib/i18n";

const TITLES: Record<Lang, string> = {
  uk: "УКР",
  en: "ENG",
};

export function LangSwitch() {
  const { lang, setLang, t } = useI18n();

  return (
    <div className="seg" role="group" aria-label={t("lang.label")}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className="seg-item"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {TITLES[code]}
        </button>
      ))}
    </div>
  );
}
