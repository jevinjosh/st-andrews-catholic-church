import React from "react";
import { useLang } from "../../context/LanguageContext";

const AnbiyamStats = ({ totalAnbiyams, totalStreetEntries, verifiedStreetCount }) => {
  const { lang, t } = useLang();

  return (
    <div
      className="anbiyam-stats-bar"
      aria-label={t("Anbiyam directory summary", "அன்பிய அடைவு சுருக்கம்")}
    >
      <div className="anbiyam-stat-item">
        <span className="anbiyam-stat-value">{totalAnbiyams}</span>
        <span className={`anbiyam-stat-label${lang === "ta" ? " tamil-text" : ""}`}>
          {t("Total Anbiyams", "மொத்த அன்பியங்கள்")}
        </span>
      </div>

      <span className="anbiyam-stat-divider" aria-hidden="true" />

      <div className="anbiyam-stat-item">
        <span className="anbiyam-stat-value">{totalStreetEntries}</span>
        <span className={`anbiyam-stat-label${lang === "ta" ? " tamil-text" : ""}`}>
          {t("Listed Street Entries", "பட்டியலிடப்பட்ட தெருக்கள்")}
        </span>
      </div>

      <span className="anbiyam-stat-divider" aria-hidden="true" />

      <div className="anbiyam-stat-item">
        <span className="anbiyam-stat-value">{verifiedStreetCount}</span>
        <span className={`anbiyam-stat-label${lang === "ta" ? " tamil-text" : ""}`}>
          {t("Mapped Streets", "வரைபடத் தெருக்கள்")}
        </span>
      </div>
    </div>
  );
};

export default AnbiyamStats;
