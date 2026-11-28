import React, { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Home, Map, MapPin, Search, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { anbiyams } from "../data/anbiyams";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Anbiyams = () => {
  const { lang, t } = useLang();
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const sectionRef = useScrollReveal(0.08);

  // Filter anbiyams by search query matching name or any street
  const filteredAnbiyams = useMemo(() => {
    if (!searchQuery.trim()) return anbiyams;
    const q = searchQuery.toLowerCase().trim();
    return anbiyams.filter((item) => {
      const nameMatch =
        item.nameEn.toLowerCase().includes(q) ||
        item.nameTa.toLowerCase().includes(q);
      const streetMatch = item.streets.some(
        (st) =>
          st.en.toLowerCase().includes(q) || st.ta.toLowerCase().includes(q)
      );
      return nameMatch || streetMatch;
    });
  }, [searchQuery]);

  const toggleAccordion = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Helper to highlight matching text
  const highlightText = (text, query) => {
    const trimmed = query.trim();
    if (!trimmed) return text;
    const parts = text.split(new RegExp(`(${trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === trimmed.toLowerCase() ? (
        <mark key={index} className="search-highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  // Generate dynamic Google Maps search link without fabricating lat/long
  const getMapLink = (streetName) => {
    const cleanStreet = streetName.replace(/–\s*Part|—\s*பாதி பகுதி/gi, "").trim();
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${cleanStreet}, Choolai, Chennai, Tamil Nadu 600007, India`
    )}`;
  };

  return (
    <section id="anbiyams" className="anbiyams-section" ref={sectionRef} aria-labelledby="anbiyams-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("BASIC ECCLESIAL COMMUNITIES", "அடிப்படை கிறிஸ்தவ வாழ்வுச் சமூகம்")}
          </span>
          <h2 id="anbiyams-heading" className="section-title">
            {t("24 Anbiyams & Street Coverage", "24 அன்பியங்கள் – தெரு விவரங்கள்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Our parish family is united across 24 basic ecclesial communities, gathering together in neighborhood prayer and mutual fellowship.",
              "எங்கள் பங்கு சமூகம் 24 அன்பியங்களாகப் பிரிக்கப்பட்டு, அண்டைப்பகுதியில் செபத்திலும் சகோதரத்துவத்திலும் ஒன்றிணைந்து வாழ்கிறது."
            )}
          </p>
        </div>

        {/* Search Bar */}
        <div className="anbiyam-search-wrap">
          <div className="search-input-box">
            <Search className="search-icon" size={18} aria-hidden="true" />
            <input
              type="text"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                "Search by Anbiyam name or street (e.g., Kalathiyappa, Adaikala, KM Garden)...",
                "அன்பியம் பெயர் அல்லது தெரு தேடுக (எ.கா. காளத்தியப்பா, அடைக்கல, கே.எம். கார்டன்)..."
              )}
              aria-label="Search Anbiyams and streets"
            />
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="search-stats">
            <span>
              {t(
                `Showing ${filteredAnbiyams.length} of ${anbiyams.length} Anbiyams`,
                `${anbiyams.length} அன்பியங்களில் ${filteredAnbiyams.length} காட்டப்படுகிறது`
              )}
            </span>
          </div>
        </div>

        {/* Anbiyams Accordion Grid */}
        <div className="anbiyams-grid">
          {filteredAnbiyams.length === 0 ? (
            <div className="no-results-box">
              <Home className="no-results-icon" size={44} aria-hidden="true" />
              <p>
                {t(
                  `No Anbiyam or street matching "${searchQuery}". Please check your search term.`,
                  `"${searchQuery}" என்ற தேடலுக்குரிய அன்பியம் அல்லது தெரு கிடைக்கவில்லை. தயவுசெய்து மீண்டும் சரிபார்க்கவும்.`
                )}
              </p>
              <button
                className="btn btn-outline-navy mt-3"
                onClick={() => setSearchQuery("")}
              >
                {t("Clear Search", "தேடலை அழிக்கவும்")}
              </button>
            </div>
          ) : (
            filteredAnbiyams.map((anbiyam) => {
              const isExpanded = expandedId === anbiyam.id || searchQuery.trim().length > 0;
              const primaryName = lang === "en" ? anbiyam.nameEn : anbiyam.nameTa;
              const secondaryName = lang === "en" ? anbiyam.nameTa : anbiyam.nameEn;

              return (
                <div
                  key={anbiyam.id}
                  className={`anbiyam-card accordion-card${isExpanded ? " expanded" : ""}`}
                >
                  <button
                    type="button"
                    className="anbiyam-header"
                    onClick={() => toggleAccordion(anbiyam.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`anbiyam-panel-${anbiyam.id}`}
                  >
                    <div className="anbiyam-number-badge">{anbiyam.id}</div>
                    <div className="anbiyam-titles">
                      <h3 className="anbiyam-name">
                        {highlightText(primaryName, searchQuery)}
                      </h3>
                      <span className="anbiyam-subname">
                        {highlightText(secondaryName, searchQuery)}
                      </span>
                    </div>
                    <div className="anbiyam-count-pill">
                      <span>{anbiyam.streets.length}</span>
                      <small>{t("streets", "தெருக்கள்")}</small>
                    </div>
                    <span className="accordion-chevron" aria-hidden="true">
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>

                  <div
                    id={`anbiyam-panel-${anbiyam.id}`}
                    className={`accordion-collapse${isExpanded ? " open" : ""}`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="anbiyam-body">
                      <div className="streets-heading">
                        <span>{t("Streets Covered:", "உள்ளடங்கிய தெருக்கள்:")}</span>
                      </div>
                      <ul className="street-list">
                        {anbiyam.streets.map((st, sIndex) => {
                          const streetLabel = lang === "en" ? st.en : st.ta;
                          const subLabel = lang === "en" ? st.ta : st.en;
                          return (
                            <li key={sIndex} className="street-item">
                              <div className="street-details">
                                <MapPin className="street-bullet" size={16} aria-hidden="true" />
                                <div>
                                  <span className="street-name">
                                    {highlightText(streetLabel, searchQuery)}
                                  </span>
                                  <span className="street-alt-name">
                                    {highlightText(subLabel, searchQuery)}
                                  </span>
                                </div>
                              </div>
                              <a
                                href={getMapLink(st.en)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="map-btn map-button-reveal"
                                title={t(
                                  `View ${st.en} on Google Maps`,
                                  `கூகிள் வரைபடத்தில் ${st.ta} காண்க`
                                )}
                                aria-label={`View ${st.en} on map`}
                              >
                                <Map className="map-icon" size={14} aria-hidden="true" />
                                <span className="map-text">{t("Map", "வரைபடம்")}</span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default Anbiyams;
