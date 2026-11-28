import React, { useRef } from "react";
import { Search, X } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const SUGGESTED_SEARCHES = [
  { labelEn: "Kalathiyappa", labelTa: "காளத்தியப்பா", queryEn: "Kalathiyappa", queryTa: "காளத்தியப்பா" },
  { labelEn: "Perambur Barracks", labelTa: "பெரம்பூர் பேரக்ஸ்", queryEn: "Perambur Barracks", queryTa: "பெரம்பூர் பேரக்ஸ்" },
  { labelEn: "K.M. Garden", labelTa: "கே.எம். கார்டன்", queryEn: "K.M. Garden", queryTa: "கே.எம். கார்டன்" },
  { labelEn: "Bricklin Road", labelTa: "பிரிக்ளிங் ரோடு", queryEn: "Bricklin Road", queryTa: "பிரிக்ளிங் ரோடு" },
  { labelEn: "Andreya", labelTa: "அந்திரேயா", queryEn: "Andreya", queryTa: "அந்திரேயா" },
];

const AnbiyamSearch = ({
  searchQuery,
  onSearchChange,
  matchingAnbiyamCount,
  totalAnbiyams,
  matchingStreetHits,
}) => {
  const { lang, t } = useLang();
  const inputRef = useRef(null);
  const hasQuery = searchQuery.trim().length > 0;

  const handleClear = () => {
    onSearchChange("");
    inputRef.current?.focus();
  };

  return (
    <div className="anbiyam-search-panel">
      <div className="anbiyam-search-box">
        <Search className="anbiyam-search-icon" size={19} aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          inputMode="search"
          className={`anbiyam-search-input${lang === "ta" ? " tamil-text" : ""}`}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t(
            "Search Anbiyam or street in English or Tamil (e.g., Kalathiyappa, KM Garden)...",
            "அன்பியம் பெயர் அல்லது தெரு தேடுக (எ.கா. காளத்தியப்பா, அடைக்கல, கே.எம். கார்டன்)..."
          )}
          aria-label={t(
            "Search Anbiyams and streets in English or Tamil",
            "அன்பியங்கள் மற்றும் தெருக்களைத் தேடவும்"
          )}
        />
        {hasQuery && (
          <button
            type="button"
            className="anbiyam-clear-btn"
            onClick={handleClear}
            aria-label={t("Clear search", "தேடலை அழிக்கவும்")}
            title={t("Clear search", "தேடலை அழிக்கவும்")}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="anbiyam-search-footer">
        <div className="anbiyam-search-meta" aria-live="polite">
          <span className={`anbiyam-search-count${lang === "ta" ? " tamil-text" : ""}`}>
            {hasQuery ? (
              matchingStreetHits > 0 ? (
                t(
                  `Showing ${matchingAnbiyamCount} of ${totalAnbiyams} Anbiyams (${matchingStreetHits} matching ${matchingStreetHits === 1 ? "street" : "streets"})`,
                  `${totalAnbiyams} அன்பியங்களில் ${matchingAnbiyamCount} காட்டப்படுகிறது (${matchingStreetHits} பொருந்தும் தெரு பதிவுகள்)`
                )
              ) : (
                t(
                  `Showing ${matchingAnbiyamCount} of ${totalAnbiyams} Anbiyams`,
                  `${totalAnbiyams} அன்பியங்களில் ${matchingAnbiyamCount} காட்டப்படுகிறது`
                )
              )
            ) : (
              t(
                `Showing all ${totalAnbiyams} Anbiyams — select one to view its streets and focus the map`,
                `அனைத்து ${totalAnbiyams} அன்பியங்களும் — தெருக்களையும் வரைபடத்தையும் காண ஒன்றைத் தேர்ந்தெடுக்கவும்`
              )
            )}
          </span>

          {hasQuery && (
            <button
              type="button"
              className={`anbiyam-text-action${lang === "ta" ? " tamil-text" : ""}`}
              onClick={handleClear}
            >
              {t("Clear search", "தேடலை அழிக்கவும்")}
            </button>
          )}
        </div>

        <div
          className="anbiyam-suggestions"
          aria-label={t("Suggested searches", "பரிந்துரைக்கப்பட்ட தேடல்கள்")}
        >
          <span className={`anbiyam-suggestions-label${lang === "ta" ? " tamil-text" : ""}`}>
            {t("Try:", "தேட:")}
          </span>
          {SUGGESTED_SEARCHES.map((chip) => {
            const chipQuery = lang === "ta" ? chip.queryTa : chip.queryEn;
            const isActive = searchQuery.trim().toLowerCase() === chipQuery.toLowerCase();
            return (
              <button
                key={chip.queryEn}
                type="button"
                className={`anbiyam-suggestion-chip${isActive ? " active" : ""}${lang === "ta" ? " tamil-text" : ""}`}
                onClick={() => onSearchChange(isActive ? "" : chipQuery)}
              >
                {lang === "ta" ? chip.labelTa : chip.labelEn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AnbiyamSearch;
