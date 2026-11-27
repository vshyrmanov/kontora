"use client";

import { useI18n } from "@/lib/i18n";
import { CalendarIcon } from "@/components/Icons";

export default function VisitsPage() {
  const { t } = useI18n();

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">{t("visits.title")}</h1>
        <p className="page-sub">{t("visits.sub")}</p>
      </div>

      <div className="panel">
        <div className="empty">
          <div className="empty-icon">
            <CalendarIcon size={30} />
          </div>
          <h2 className="empty-title">{t("visits.empty.title")}</h2>
          <p className="empty-text">{t("visits.empty.text")}</p>
        </div>
      </div>
    </>
  );
}
