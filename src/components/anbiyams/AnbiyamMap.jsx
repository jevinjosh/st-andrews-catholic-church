import React, { useEffect, useMemo, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from "react-leaflet";
import { ExternalLink, Minus, Plus, RotateCcw, Route } from "lucide-react";
import { useLang } from "../../context/LanguageContext";
import {
  buildGoogleMapsSearchUrl,
  CHOOLAI_CENTER,
  CHURCH_LANDMARK,
} from "../../data/anbiyamCoordinates";

function createChurchIcon() {
  return L.divIcon({
    className: "anbiyam-leaflet-icon",
    html: `<span class="anbiyam-pin anbiyam-pin--church" title="St. Andrew's Catholic Church">✝</span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}

function createStreetIcon({ variant, routeBadge }) {
  const badgeHtml = routeBadge ? `<span class="anbiyam-pin-badge">${routeBadge}</span>` : "";
  return L.divIcon({
    className: "anbiyam-leaflet-icon",
    html: `<span class="anbiyam-pin anbiyam-pin--${variant}">${badgeHtml}</span>`,
    iconSize: variant === "focused" ? [28, 28] : variant === "active" ? [22, 22] : [14, 14],
    iconAnchor: variant === "focused" ? [14, 14] : variant === "active" ? [11, 11] : [7, 7],
    popupAnchor: [0, -14],
  });
}

const MapController = ({
  activeMarkers,
  focusedStreetKey,
  selectedAnbiyamId,
  searchQuery,
  markerRefs,
  invalidateSignal,
  resetSignal,
}) => {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 120);
    return () => clearTimeout(timer);
  }, [map, invalidateSignal]);

  useEffect(() => {
    if (focusedStreetKey && markerRefs.current[focusedStreetKey]) {
      const marker = markerRefs.current[focusedStreetKey];
      const latLng = marker.getLatLng();
      map.flyTo(latLng, 17, { duration: 0.6 });
      marker.openPopup();
    }
  }, [map, focusedStreetKey, markerRefs]);

  useEffect(() => {
    if (focusedStreetKey) return;

    if (activeMarkers.length > 0) {
      const bounds = L.latLngBounds(activeMarkers.map((m) => [m.lat, m.lon]));
      if (selectedAnbiyamId || searchQuery.trim()) {
        map.fitBounds(bounds, { padding: [48, 48], maxZoom: 16.5, animate: true });
      } else {
        map.fitBounds(bounds, { padding: [32, 32], maxZoom: 15.5, animate: true });
      }
    } else {
      map.setView(CHOOLAI_CENTER, 15, { animate: true });
    }
  }, [map, activeMarkers, selectedAnbiyamId, searchQuery, focusedStreetKey, resetSignal]);

  return null;
};

const MapControlsOverlay = ({ onResetView, showReset }) => {
  const map = useMap();
  const { t } = useLang();

  return (
    <div className="anbiyam-map-controls" aria-label={t("Map controls", "வரைபட கட்டுப்பாடுகள்")}>
      <button
        type="button"
        className="anbiyam-map-ctrl-btn"
        onClick={() => map.zoomIn()}
        aria-label={t("Zoom in", "பெரிதாக்கு")}
        title={t("Zoom in", "பெரிதாக்கு")}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="anbiyam-map-ctrl-btn"
        onClick={() => map.zoomOut()}
        aria-label={t("Zoom out", "சிறிதாக்கு")}
        title={t("Zoom out", "சிறிதாக்கு")}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      {showReset && (
        <button
          type="button"
          className="anbiyam-map-ctrl-btn"
          onClick={onResetView}
          aria-label={t("Reset map view", "வரைபடத்தை மீட்டமை")}
          title={t("Reset map view", "வரைபடத்தை மீட்டமை")}
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

const AnbiyamMap = ({
  verifiedStreets,
  selectedAnbiyam,
  matchingStreetKeys,
  searchQuery,
  focusedStreetKey,
  routeOrigin,
  routeDestination,
  invalidateSignal,
  onSelectAnbiyam,
  onSelectForRoute,
  onResetView,
  resetSignal,
}) => {
  const { lang, t } = useLang();
  const markerRefs = useRef({});
  const churchIcon = useMemo(() => createChurchIcon(), []);
  const hasQuery = searchQuery.trim().length > 0;

  // Determine which markers are currently highlighted / active for bounds fitting
  const activeMarkers = useMemo(() => {
    if (selectedAnbiyam) {
      return verifiedStreets.filter((loc) =>
        loc.anbiyams.some((a) => a.id === selectedAnbiyam.id)
      );
    }
    if (hasQuery) {
      return verifiedStreets.filter((loc) => matchingStreetKeys.has(loc.key));
    }
    return verifiedStreets;
  }, [verifiedStreets, selectedAnbiyam, hasQuery, matchingStreetKeys]);

  const routeLine = useMemo(() => {
    if (
      routeOrigin?.verified &&
      routeDestination?.verified &&
      typeof routeOrigin.lat === "number" &&
      typeof routeDestination.lat === "number"
    ) {
      return [
        [routeOrigin.lat, routeOrigin.lon],
        [routeDestination.lat, routeDestination.lon],
      ];
    }
    return null;
  }, [routeOrigin, routeDestination]);

  return (
    <div className="anbiyam-map-card">
      <div className="anbiyam-map-topbar">
        <div className="anbiyam-map-status">
          <span className="anbiyam-map-dot" aria-hidden="true" />
          <span className={lang === "ta" ? "tamil-text" : undefined}>
            {selectedAnbiyam
              ? t(
                  `${selectedAnbiyam.nameEn} — ${activeMarkers.length} verified ${
                    activeMarkers.length === 1 ? "location" : "locations"
                  }`,
                  `${selectedAnbiyam.nameTa} — ${activeMarkers.length} உறுதிசெய்யப்பட்ட இடங்கள்`
                )
              : hasQuery
              ? t(
                  `${activeMarkers.length} matching verified street ${
                    activeMarkers.length === 1 ? "location" : "locations"
                  }`,
                  `${activeMarkers.length} பொருந்தும் வரைபட இடங்கள்`
                )
              : t(
                  `Choolai Parish Map — ${verifiedStreets.length} verified street locations`,
                  `சூளை பங்கு வரைபடம் — ${verifiedStreets.length} உறுதிசெய்யப்பட்ட தெருக்கள்`
                )}
          </span>
        </div>

        <div className="anbiyam-map-legend" aria-hidden="true">
          <span className="anbiyam-legend-item">
            <span className="anbiyam-legend-swatch church" />
            <span>{t("Church", "ஆலயம்")}</span>
          </span>
          <span className="anbiyam-legend-item">
            <span className="anbiyam-legend-swatch active" />
            <span>{selectedAnbiyam ? t("Selected", "தேர்ந்தெடுத்தது") : t("Street", "தெரு")}</span>
          </span>
        </div>
      </div>

      <div className="anbiyam-map-viewport">
        {selectedAnbiyam && activeMarkers.length === 0 && (
          <div className={`anbiyam-map-notice${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              `Exact OpenStreetMap pins are not yet verified for ${selectedAnbiyam.nameEn}. Use the Google Maps links in the street list.`,
              `${selectedAnbiyam.nameTa} தெருக்களுக்கான துல்லியமான வரைபடப் புள்ளிகள் இன்னும் உறுதிசெய்யப்படவில்லை. தெரு பட்டியலில் உள்ள கூகிள் வரைபட இணைப்பைப் பயன்படுத்தவும்.`
            )}
          </div>
        )}

        <MapContainer
          center={CHOOLAI_CENTER}
          zoom={15}
          zoomControl={false}
          scrollWheelZoom={true}
          className="anbiyam-leaflet-container"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapController
            activeMarkers={activeMarkers}
            focusedStreetKey={focusedStreetKey}
            selectedAnbiyamId={selectedAnbiyam?.id ?? null}
            searchQuery={searchQuery}
            markerRefs={markerRefs}
            invalidateSignal={invalidateSignal}
            resetSignal={resetSignal}
          />

          <MapControlsOverlay
            onResetView={onResetView}
            showReset={Boolean(selectedAnbiyam || focusedStreetKey || hasQuery)}
          />

          {/* Parish Church Landmark */}
          <Marker position={[CHURCH_LANDMARK.lat, CHURCH_LANDMARK.lon]} icon={churchIcon} zIndexOffset={500}>
            <Popup>
              <div className="anbiyam-popup">
                <strong className="anbiyam-popup-title">
                  {lang === "ta" ? CHURCH_LANDMARK.nameTa : CHURCH_LANDMARK.nameEn}
                </strong>
                <p className="anbiyam-popup-sub">{CHURCH_LANDMARK.addressEn}</p>
              </div>
            </Popup>
          </Marker>

          {/* Dashed preview line when both Origin and Destination have verified coordinates */}
          {routeLine && (
            <Polyline
              positions={routeLine}
              pathOptions={{
                color: "#B49A6A",
                weight: 3.5,
                dashArray: "7 7",
                opacity: 0.9,
              }}
            />
          )}

          {/* Verified Street Markers */}
          {verifiedStreets.map((loc) => {
            const belongsToSelected = selectedAnbiyam
              ? loc.anbiyams.some((a) => a.id === selectedAnbiyam.id)
              : false;
            const matchesSearch = hasQuery ? matchingStreetKeys.has(loc.key) : false;
            const isOrigin = routeOrigin?.key === loc.key;
            const isDest = routeDestination?.key === loc.key;
            const isFocused = focusedStreetKey === loc.key;

            let variant = "default";
            if (isFocused) {
              variant = "focused";
            } else if (selectedAnbiyam) {
              variant = belongsToSelected || isOrigin || isDest ? "active" : "dimmed";
            } else if (hasQuery) {
              variant = matchesSearch || isOrigin || isDest ? "active" : "dimmed";
            } else if (isOrigin || isDest) {
              variant = "active";
            }

            const routeBadge = isOrigin ? "A" : isDest ? "B" : null;
            const icon = createStreetIcon({ variant, routeBadge });
            const zOffset =
              variant === "focused" ? 900 : variant === "active" ? 300 : variant === "dimmed" ? -100 : 50;

            const routePayload = {
              key: loc.key,
              streetEn: loc.streetEn,
              streetTa: loc.streetTa,
              verified: true,
              lat: loc.lat,
              lon: loc.lon,
            };

            return (
              <Marker
                key={loc.key}
                position={[loc.lat, loc.lon]}
                icon={icon}
                zIndexOffset={zOffset}
                ref={(ref) => {
                  if (ref) {
                    markerRefs.current[loc.key] = ref;
                  } else {
                    delete markerRefs.current[loc.key];
                  }
                }}
              >
                <Popup>
                  <div className="anbiyam-popup">
                    <strong className="anbiyam-popup-title">{loc.streetEn}</strong>
                    <span className="anbiyam-popup-ta tamil-text" lang="ta">
                      {loc.streetTa}
                    </span>
                    {loc.osmName && loc.osmName.toLowerCase() !== loc.streetEn.toLowerCase() && (
                      <span className="anbiyam-popup-osm">OSM: {loc.osmName}</span>
                    )}
                    {loc.hasPartialCoverage && (
                      <span className="anbiyam-popup-note">
                        {t(
                          "Note: Partial street coverage in one or more Anbiyams.",
                          "குறிப்பு: ஒன்றுக்கு மேற்பட்ட அன்பியங்களில் பகுதி அளவு உள்ளடக்கம்."
                        )}
                      </span>
                    )}

                    <div className="anbiyam-popup-anbiyams">
                      <span className="anbiyam-popup-label">
                        {t("Associated Anbiyams:", "தொடர்புடைய அன்பியங்கள்:")}
                      </span>
                      <div className="anbiyam-popup-chips">
                        {loc.anbiyams.map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            className={`anbiyam-popup-chip${
                              selectedAnbiyam?.id === a.id ? " active" : ""
                            }`}
                            onClick={() => onSelectAnbiyam(a.id)}
                          >
                            #{String(a.id).padStart(2, "0")}{" "}
                            {lang === "ta" ? a.nameTa : a.nameEn}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="anbiyam-popup-actions">
                      <button
                        type="button"
                        className={`anbiyam-popup-btn${
                          isOrigin || isDest ? " active" : ""
                        }`}
                        onClick={() => onSelectForRoute(routePayload)}
                      >
                        <Route size={13} aria-hidden="true" />
                        <span>
                          {isOrigin
                            ? t("Origin (A) — Remove", "தொடக்கம் (A) — நீக்கு")
                            : isDest
                            ? t("Dest (B) — Remove", "சேரும் (B) — நீக்கு")
                            : !routeOrigin
                            ? t("Set as Origin", "தொடக்கமாக அமை")
                            : !routeDestination
                            ? t("Set as Destination", "சேருமிடமாக அமை")
                            : t("Replace Destination", "சேருமிடத்தை மாற்று")}
                        </span>
                      </button>

                      <a
                        href={buildGoogleMapsSearchUrl(loc.streetEn)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="anbiyam-popup-link"
                      >
                        <ExternalLink size={12} aria-hidden="true" />
                        <span>{t("Google Maps", "வரைபடம்")}</span>
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
};

export default AnbiyamMap;
