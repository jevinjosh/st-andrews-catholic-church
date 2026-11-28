import React, { useMemo, useState } from "react";
import { List, Map as MapIcon } from "lucide-react";
import { useLang } from "../../context/LanguageContext";
import { anbiyams } from "../../data/anbiyams";
import { normalizeStreetKey } from "../../data/anbiyamCoordinates";
import AnbiyamDirectory from "./AnbiyamDirectory";
import AnbiyamMap from "./AnbiyamMap";
import AnbiyamSearch from "./AnbiyamSearch";
import RouteSelectionPanel from "./RouteSelectionPanel";

const AnbiyamExplorer = ({ streetDirectory }) => {
  const { lang, t } = useLang();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAnbiyamId, setSelectedAnbiyamId] = useState(null);
  const [focusedStreetKey, setFocusedStreetKey] = useState(null);
  const [mobileView, setMobileView] = useState("list"); // "list" | "map"
  const [resetSignal, setResetSignal] = useState(0);

  // Two-street route planner state
  const [routeOrigin, setRouteOrigin] = useState(null);
  const [routeDestination, setRouteDestination] = useState(null);
  const [travelMode, setTravelMode] = useState("walking");

  const verifiedStreets = useMemo(
    () => streetDirectory.filter((loc) => loc.verified),
    [streetDirectory]
  );

  // Filter Anbiyams by English or Tamil Anbiyam name or street name
  const { filteredAnbiyams, matchingStreetHits, matchingStreetKeys } = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return {
        filteredAnbiyams: anbiyams.map((item) => ({ item, matchedStreetCount: 0 })),
        matchingStreetHits: 0,
        matchingStreetKeys: new Set(),
      };
    }

    const q = trimmed.toLowerCase();
    let streetHits = 0;
    const keys = new Set();
    const matched = [];

    for (const item of anbiyams) {
      const nameMatch =
        item.nameEn.toLowerCase().includes(q) ||
        item.nameTa.toLowerCase().includes(q);
      let matchedStreetCount = 0;

      for (const st of item.streets) {
        if (st.en.toLowerCase().includes(q) || st.ta.toLowerCase().includes(q)) {
          matchedStreetCount += 1;
          keys.add(normalizeStreetKey(st.en));
        }
      }

      if (nameMatch || matchedStreetCount > 0) {
        streetHits += matchedStreetCount;
        matched.push({ item, matchedStreetCount });
      }
    }

    return {
      filteredAnbiyams: matched,
      matchingStreetHits: streetHits,
      matchingStreetKeys: keys,
    };
  }, [searchQuery]);

  const selectedAnbiyam = useMemo(
    () => anbiyams.find((a) => a.id === selectedAnbiyamId) || null,
    [selectedAnbiyamId]
  );

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setFocusedStreetKey(null);
    // Return to directory overview when typing a new search so matching results are visible
    if (selectedAnbiyamId !== null && value.trim().length > 0) {
      setSelectedAnbiyamId(null);
    }
  };

  const handleSelectAnbiyam = (id) => {
    setSelectedAnbiyamId(id);
    setFocusedStreetKey(null);
  };

  const handleBackToAll = () => {
    setSelectedAnbiyamId(null);
    setFocusedStreetKey(null);
  };

  const handleFocusStreet = (key) => {
    setFocusedStreetKey(key);
    // On mobile, switch to Map View when user taps Focus so they immediately see the pin
    if (typeof window !== "undefined" && window.innerWidth <= 960) {
      setMobileView("map");
    }
  };

  const handleSelectForRoute = (streetLoc) => {
    if (routeOrigin?.key === streetLoc.key) {
      setRouteOrigin(null);
      return;
    }
    if (routeDestination?.key === streetLoc.key) {
      setRouteDestination(null);
      return;
    }
    if (!routeOrigin) {
      setRouteOrigin(streetLoc);
    } else {
      // Max 2 locations: populate destination or replace destination when both are already filled
      setRouteDestination(streetLoc);
    }
  };

  const handleSwapRoute = () => {
    const prevOrigin = routeOrigin;
    setRouteOrigin(routeDestination);
    setRouteDestination(prevOrigin);
  };

  const handleResetView = () => {
    setFocusedStreetKey(null);
    setResetSignal((s) => s + 1);
  };

  return (
    <div className="anbiyam-explorer-band">
      <div className="anbiyam-wide-container">
        <AnbiyamSearch
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          matchingAnbiyamCount={filteredAnbiyams.length}
          totalAnbiyams={anbiyams.length}
          matchingStreetHits={matchingStreetHits}
        />

        <RouteSelectionPanel
          origin={routeOrigin}
          destination={routeDestination}
          travelMode={travelMode}
          onTravelModeChange={setTravelMode}
          onClearOrigin={() => setRouteOrigin(null)}
          onClearDestination={() => setRouteDestination(null)}
          onSwap={handleSwapRoute}
          onClearAll={() => {
            setRouteOrigin(null);
            setRouteDestination(null);
          }}
        />

        {/* Mobile List / Map View Switch */}
        <div className="anbiyam-mobile-tabs" role="tablist" aria-label={t("Directory or Map view", "பட்டியல் அல்லது வரைபடக் காட்சி")}>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "list"}
            className={`anbiyam-mobile-tab${mobileView === "list" ? " active" : ""}${
              lang === "ta" ? " tamil-text" : ""
            }`}
            onClick={() => setMobileView("list")}
          >
            <List size={16} aria-hidden="true" />
            <span>{t("List View", "பட்டியல் காட்சி")}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "map"}
            className={`anbiyam-mobile-tab${mobileView === "map" ? " active" : ""}${
              lang === "ta" ? " tamil-text" : ""
            }`}
            onClick={() => setMobileView("map")}
          >
            <MapIcon size={16} aria-hidden="true" />
            <span>{t("Map View", "வரைபடக் காட்சி")}</span>
          </button>
        </div>

        {/* Two-Column Synchronized Explorer: 43% Left Directory / 57% Right Interactive Map */}
        <div className="anbiyam-explorer-grid">
          <div className={`anbiyam-left-col${mobileView === "list" ? " mobile-active" : ""}`}>
            <AnbiyamDirectory
              filteredAnbiyams={filteredAnbiyams}
              selectedAnbiyam={selectedAnbiyam}
              searchQuery={searchQuery}
              focusedStreetKey={focusedStreetKey}
              routeOrigin={routeOrigin}
              routeDestination={routeDestination}
              onSelectAnbiyam={handleSelectAnbiyam}
              onBackToAll={handleBackToAll}
              onFocusStreet={handleFocusStreet}
              onSelectForRoute={handleSelectForRoute}
              onClearSearch={() => handleSearchChange("")}
            />
          </div>

          <div className={`anbiyam-right-col${mobileView === "map" ? " mobile-active" : ""}`}>
            <AnbiyamMap
              verifiedStreets={verifiedStreets}
              selectedAnbiyam={selectedAnbiyam}
              matchingStreetKeys={matchingStreetKeys}
              searchQuery={searchQuery}
              focusedStreetKey={focusedStreetKey}
              routeOrigin={routeOrigin}
              routeDestination={routeDestination}
              invalidateSignal={mobileView}
              onSelectAnbiyam={handleSelectAnbiyam}
              onSelectForRoute={handleSelectForRoute}
              onResetView={handleResetView}
              resetSignal={resetSignal}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnbiyamExplorer;
