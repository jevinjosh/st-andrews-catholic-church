import React from "react";
import { ArrowLeftRight, Car, Footprints, Navigation, X } from "lucide-react";
import { useLang } from "../../context/LanguageContext";
import { buildGoogleMapsDirectionsUrl } from "../../data/anbiyamCoordinates";

const RouteSelectionPanel = ({
  origin,
  destination,
  travelMode,
  onTravelModeChange,
  onClearOrigin,
  onClearDestination,
  onSwap,
  onClearAll,
}) => {
  const { lang, t } = useLang();
  const hasOne = Boolean(origin) !== Boolean(destination);
  const hasBoth = Boolean(origin && destination);
  const directionsUrl = hasBoth
    ? buildGoogleMapsDirectionsUrl(origin, destination, travelMode)
    : null;

  return (
    <div
      className={`anbiyam-route-panel${hasBoth ? " ready" : hasOne ? " partial" : ""}`}
      aria-label={t("Two-street directions planner", "இரு தெரு வழித்தடத் திட்டமிடல்")}
    >
      <div className="anbiyam-route-header">
        <div className="anbiyam-route-title-group">
          <Navigation size={16} className="anbiyam-route-icon" aria-hidden="true" />
          <span className={`anbiyam-route-title${lang === "ta" ? " tamil-text" : ""}`}>
            {t("Two-Street Route Planner", "இரு தெரு வழித்தட உதவி")}
          </span>
        </div>

        <div className="anbiyam-route-controls-top">
          <div
            className="anbiyam-travel-mode"
            role="group"
            aria-label={t("Travel mode", "பயண முறை")}
          >
            <button
              type="button"
              className={`anbiyam-mode-btn${travelMode === "walking" ? " active" : ""}`}
              onClick={() => onTravelModeChange("walking")}
              aria-pressed={travelMode === "walking"}
              title={t("Walking directions", "நடைபாதை வழி")}
            >
              <Footprints size={13} aria-hidden="true" />
              <span className={lang === "ta" ? "tamil-text" : undefined}>
                {t("Walk", "நடை")}
              </span>
            </button>
            <button
              type="button"
              className={`anbiyam-mode-btn${travelMode === "driving" ? " active" : ""}`}
              onClick={() => onTravelModeChange("driving")}
              aria-pressed={travelMode === "driving"}
              title={t("Driving directions", "வாகன வழி")}
            >
              <Car size={13} aria-hidden="true" />
              <span className={lang === "ta" ? "tamil-text" : undefined}>
                {t("Drive", "வாகனம்")}
              </span>
            </button>
          </div>

          {(origin || destination) && (
            <button
              type="button"
              className={`anbiyam-route-clear-all${lang === "ta" ? " tamil-text" : ""}`}
              onClick={onClearAll}
            >
              {t("Reset", "மீட்டமை")}
            </button>
          )}
        </div>
      </div>

      <div className="anbiyam-route-slots">
        <div className={`anbiyam-route-slot${origin ? " filled" : ""}`}>
          <span className="anbiyam-slot-badge">A</span>
          <div className="anbiyam-slot-body">
            <span className={`anbiyam-slot-kicker${lang === "ta" ? " tamil-text" : ""}`}>
              {t("Origin", "தொடக்கம்")}
            </span>
            {origin ? (
              <span className={`anbiyam-slot-value${lang === "ta" ? " tamil-text" : ""}`}>
                {lang === "ta" ? origin.streetTa : origin.streetEn}
              </span>
            ) : (
              <span className={`anbiyam-slot-placeholder${lang === "ta" ? " tamil-text" : ""}`}>
                {t("Pick starting street from list or map", "பட்டியல் அல்லது வரைபடத்திலிருந்து தொடக்கத் தெருவைத் தேர்ந்தெடுக்கவும்")}
              </span>
            )}
          </div>
          {origin && (
            <button
              type="button"
              className="anbiyam-slot-remove"
              onClick={onClearOrigin}
              aria-label={t("Remove origin street", "தொடக்கத் தெருவை நீக்கு")}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          className="anbiyam-route-swap"
          onClick={onSwap}
          disabled={!origin && !destination}
          aria-label={t("Swap origin and destination", "தொடக்கம் மற்றும் சேருமிடத்தை மாற்று")}
          title={t("Swap origin and destination", "தொடக்கம் மற்றும் சேருமிடத்தை மாற்று")}
        >
          <ArrowLeftRight size={14} aria-hidden="true" />
        </button>

        <div className={`anbiyam-route-slot${destination ? " filled" : ""}`}>
          <span className="anbiyam-slot-badge">B</span>
          <div className="anbiyam-slot-body">
            <span className={`anbiyam-slot-kicker${lang === "ta" ? " tamil-text" : ""}`}>
              {t("Destination", "சேருமிடம்")}
            </span>
            {destination ? (
              <span className={`anbiyam-slot-value${lang === "ta" ? " tamil-text" : ""}`}>
                {lang === "ta" ? destination.streetTa : destination.streetEn}
              </span>
            ) : (
              <span className={`anbiyam-slot-placeholder${lang === "ta" ? " tamil-text" : ""}`}>
                {t("Pick destination street", "சேரும் தெருவைத் தேர்ந்தெடுக்கவும்")}
              </span>
            )}
          </div>
          {destination && (
            <button
              type="button"
              className="anbiyam-slot-remove"
              onClick={onClearDestination}
              aria-label={t("Remove destination street", "சேரும் தெருவை நீக்கு")}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="anbiyam-route-cta-wrap">
          {hasBoth ? (
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`anbiyam-directions-btn${lang === "ta" ? " tamil-text" : ""}`}
            >
              <Navigation size={15} aria-hidden="true" />
              <span>{t("Get Directions in Google Maps", "கூகிள் வரைபடத்தில் வழி காண்க")}</span>
            </a>
          ) : (
            <p className={`anbiyam-route-hint${lang === "ta" ? " tamil-text" : ""}`}>
              {hasOne
                ? t(
                    "Select one more street (2 total) to open directions.",
                    "வழித்தடத்தைத் திறக்க இன்னும் ஒரு தெருவைத் தேர்ந்தெடுக்கவும்."
                  )
                : t(
                    "Select any 2 streets from an Anbiyam or map popup for directions.",
                    "வழித்தடம் பெற ஏதேனும் 2 தெருக்களைத் தேர்ந்தெடுக்கவும்."
                  )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RouteSelectionPanel;
