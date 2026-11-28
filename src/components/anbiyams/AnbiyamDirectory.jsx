import React from "react";
import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Crosshair,
  ExternalLink,
  Home,
  MapPin,
  Route,
} from "lucide-react";
import { useLang } from "../../context/LanguageContext";
import {
  buildGoogleMapsSearchUrl,
  getStreetCoordinateMeta,
  stripPartialSuffix,
} from "../../data/anbiyamCoordinates";
import { highlightText } from "./anbiyamUtils";

const AnbiyamDirectory = ({
  filteredAnbiyams,
  selectedAnbiyam,
  searchQuery,
  focusedStreetKey,
  routeOrigin,
  routeDestination,
  onSelectAnbiyam,
  onBackToAll,
  onFocusStreet,
  onSelectForRoute,
  onClearSearch,
}) => {
  const { lang, t } = useLang();
  const hasQuery = searchQuery.trim().length > 0;

  // Detail View: When a specific Anbiyam is selected, show ONLY its streets
  if (selectedAnbiyam) {
    const primaryName = lang === "en" ? selectedAnbiyam.nameEn : selectedAnbiyam.nameTa;
    const secondaryName = lang === "en" ? selectedAnbiyam.nameTa : selectedAnbiyam.nameEn;
    const verifiedCount = selectedAnbiyam.streets.reduce(
      (count, st) => (getStreetCoordinateMeta(st.en).verified ? count + 1 : count),
      0
    );

    return (
      <div className="anbiyam-dir-panel anbiyam-detail-view">
        <div className="anbiyam-detail-topbar">
          <button
            type="button"
            className={`anbiyam-back-btn${lang === "ta" ? " tamil-text" : ""}`}
            onClick={onBackToAll}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{t("All 24 Anbiyams", "அனைத்து 24 அன்பியங்கள்")}</span>
          </button>

          <span className={`anbiyam-detail-coverage${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              `${verifiedCount} of ${selectedAnbiyam.streets.length} pinned on map`,
              `${selectedAnbiyam.streets.length} தெருக்களில் ${verifiedCount} வரைபடத்தில்`
            )}
          </span>
        </div>

        <div className="anbiyam-selected-banner">
          <span className="anbiyam-number-badge active">
            {String(selectedAnbiyam.id).padStart(2, "0")}
          </span>
          <div className="anbiyam-selected-titles">
            <h3
              className={`anbiyam-selected-name${lang === "ta" ? " tamil-text" : ""}`}
              lang={lang === "ta" ? "ta" : "en"}
            >
              {highlightText(primaryName, searchQuery)}
            </h3>
            <p
              className={`anbiyam-selected-sub${lang === "en" ? " tamil-text" : ""}`}
              lang={lang === "en" ? "ta" : "en"}
            >
              {highlightText(secondaryName, searchQuery)}
            </p>
          </div>
          <span className={`anbiyam-count-pill active${lang === "ta" ? " tamil-text" : ""}`}>
            {selectedAnbiyam.streets.length}{" "}
            {t(
              selectedAnbiyam.streets.length === 1 ? "street" : "streets",
              selectedAnbiyam.streets.length === 1 ? "தெரு" : "தெருக்கள்"
            )}
          </span>
        </div>

        <div className="anbiyam-street-list-scroll">
          <ul className="anbiyam-street-list">
            {selectedAnbiyam.streets.map((st, idx) => {
              const meta = getStreetCoordinateMeta(st.en);
              const isFocused = focusedStreetKey === meta.key && meta.verified;
              const isOrigin = routeOrigin?.key === meta.key;
              const isDest = routeDestination?.key === meta.key;
              const streetLabel = lang === "en" ? st.en : st.ta;
              const subLabel = lang === "en" ? st.ta : st.en;

              const routePayload = {
                key: meta.key,
                streetEn: stripPartialSuffix(st.en),
                streetTa: stripPartialSuffix(st.ta),
                verified: meta.verified,
                lat: meta.lat,
                lon: meta.lon,
              };

              return (
                <li
                  key={`${selectedAnbiyam.id}-${idx}`}
                  className={`anbiyam-street-row${isFocused ? " focused" : ""}${
                    isOrigin || isDest ? " in-route" : ""
                  }`}
                >
                  <div className="anbiyam-street-main">
                    <div className="anbiyam-street-icon-wrap" aria-hidden="true">
                      {meta.verified ? (
                        <MapPin size={16} className="anbiyam-street-pin verified" />
                      ) : (
                        <AlertCircle size={16} className="anbiyam-street-pin unverified" />
                      )}
                    </div>

                    <div className="anbiyam-street-info">
                      <span
                        className={`anbiyam-street-en${lang === "ta" ? " tamil-text" : ""}`}
                        lang={lang === "ta" ? "ta" : "en"}
                      >
                        {highlightText(streetLabel, searchQuery)}
                      </span>
                      <span
                        className={`anbiyam-street-ta${lang === "en" ? " tamil-text" : ""}`}
                        lang={lang === "en" ? "ta" : "en"}
                      >
                        {highlightText(subLabel, searchQuery)}
                      </span>

                      <div className="anbiyam-street-badges">
                        {meta.isPartial && (
                          <span className={`anbiyam-status-tag partial${lang === "ta" ? " tamil-text" : ""}`}>
                            {t("Partial coverage", "பாதி பகுதி")}
                          </span>
                        )}
                        {!meta.verified && (
                          <span className={`anbiyam-status-tag unverified${lang === "ta" ? " tamil-text" : ""}`}>
                            {meta.statusReason === "ambiguous" || meta.statusReason === "multi-segment"
                              ? t("Ambiguous / multi-segment", "பல பிரிவு / தெளிவற்ற இடம்")
                              : t("Map location unverified", "வரைபட இடம் உறுதிசெய்யப்படவில்லை")}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="anbiyam-street-controls">
                    {meta.verified && (
                      <button
                        type="button"
                        className={`anbiyam-street-btn focus${isFocused ? " active" : ""}${
                          lang === "ta" ? " tamil-text" : ""
                        }`}
                        onClick={() => onFocusStreet(meta.key)}
                        aria-label={t(
                          `Focus ${st.en} on map`,
                          `வரைபடத்தில் ${st.ta} காட்டு`
                        )}
                      >
                        <Crosshair size={13} aria-hidden="true" />
                        <span>{t("Focus", "காட்டு")}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      className={`anbiyam-street-btn route${
                        isOrigin ? " origin" : isDest ? " dest" : ""
                      }${lang === "ta" ? " tamil-text" : ""}`}
                      onClick={() => onSelectForRoute(routePayload)}
                      aria-pressed={isOrigin || isDest}
                    >
                      <Route size={13} aria-hidden="true" />
                      <span>
                        {isOrigin
                          ? t("Origin (A)", "தொடக்கம் (A)")
                          : isDest
                          ? t("Dest (B)", "சேரும் (B)")
                          : t("Route", "வழி")}
                      </span>
                    </button>

                    <a
                      href={buildGoogleMapsSearchUrl(st.en)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`anbiyam-street-btn gmaps${lang === "ta" ? " tamil-text" : ""}`}
                      aria-label={t(
                        `Search ${st.en} on Google Maps`,
                        `கூகிள் வரைபடத்தில் ${st.ta} தேடு`
                      )}
                      title={t(
                        `Search ${st.en} on Google Maps`,
                        `கூகிள் வரைபடத்தில் ${st.ta} தேடு`
                      )}
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      <span>{t("Google Maps", "வரைபடம்")}</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  // Overview View: All 24 (or search-filtered) Anbiyams — never auto-expanded
  return (
    <div className="anbiyam-dir-panel anbiyam-overview-view">
      <div className="anbiyam-dir-head">
        <span className={`anbiyam-dir-kicker${lang === "ta" ? " tamil-text" : ""}`}>
          {t("ANBIYAM DIRECTORY", "அன்பிய அடைவு")}
        </span>
        <p className={`anbiyam-dir-instruction${lang === "ta" ? " tamil-text" : ""}`}>
          {t(
            "Select an Anbiyam below to view its streets and focus the map.",
            "தெருக்களையும் வரைபடத்தையும் காண கீழே உள்ள அன்பியத்தைத் தேர்ந்தெடுக்கவும்."
          )}
        </p>
      </div>

      {filteredAnbiyams.length === 0 ? (
        <div className="anbiyam-empty-box">
          <Home className="anbiyam-empty-icon" size={38} strokeWidth={1.6} aria-hidden="true" />
          <p className={`anbiyam-empty-text${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              `No Anbiyam or street matching "${searchQuery}".`,
              `"${searchQuery}" என்ற தேடலுக்குரிய அன்பியம் அல்லது தெரு கிடைக்கவில்லை.`
            )}
          </p>
          <button
            type="button"
            className={`anbiyam-empty-btn${lang === "ta" ? " tamil-text" : ""}`}
            onClick={onClearSearch}
          >
            {t("Clear Search", "தேடலை அழிக்கவும்")}
          </button>
        </div>
      ) : (
        <div className="anbiyam-selector-scroll">
          <ul className="anbiyam-selector-list">
            {filteredAnbiyams.map(({ item: anbiyam, matchedStreetCount }) => {
              const primaryName = lang === "en" ? anbiyam.nameEn : anbiyam.nameTa;
              const secondaryName = lang === "en" ? anbiyam.nameTa : anbiyam.nameEn;

              return (
                <li key={anbiyam.id}>
                  <button
                    type="button"
                    className="anbiyam-selector-card"
                    onClick={() => onSelectAnbiyam(anbiyam.id)}
                  >
                    <span className="anbiyam-number-badge">
                      {String(anbiyam.id).padStart(2, "0")}
                    </span>

                    <div className="anbiyam-selector-titles">
                      <span
                        className={`anbiyam-selector-name${lang === "ta" ? " tamil-text" : ""}`}
                        lang={lang === "ta" ? "ta" : "en"}
                      >
                        {highlightText(primaryName, searchQuery)}
                      </span>
                      <span
                        className={`anbiyam-selector-sub${lang === "en" ? " tamil-text" : ""}`}
                        lang={lang === "en" ? "ta" : "en"}
                      >
                        {highlightText(secondaryName, searchQuery)}
                      </span>
                      {hasQuery && matchedStreetCount > 0 && (
                        <span className={`anbiyam-match-hint${lang === "ta" ? " tamil-text" : ""}`}>
                          {t(
                            `${matchedStreetCount} matching ${matchedStreetCount === 1 ? "street" : "streets"}`,
                            `${matchedStreetCount} பொருந்தும் தெரு`
                          )}
                        </span>
                      )}
                    </div>

                    <div className="anbiyam-selector-right">
                      <span className={`anbiyam-count-pill${lang === "ta" ? " tamil-text" : ""}`}>
                        {anbiyam.streets.length}{" "}
                        {t(
                          anbiyam.streets.length === 1 ? "st." : "sts.",
                          "தெரு"
                        )}
                      </span>
                      <ChevronRight size={17} className="anbiyam-selector-arrow" aria-hidden="true" />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AnbiyamDirectory;
