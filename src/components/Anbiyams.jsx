import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Copy, ExternalLink, Home, MapPin, Search, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { anbiyams } from "../data/anbiyams";
import { useScrollReveal } from "../hooks/useScrollReveal";

// Generate dynamic Google Maps search link without fabricating lat/long
const getMapLink = (streetName) => {
  const cleanStreet = streetName.replace(/–\s*Part|—\s*பாதி பகுதி/gi, "").trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${cleanStreet}, Choolai, Chennai, Tamil Nadu 600007, India`
  )}`;
};

// Helper to highlight matching text safely in both English and Tamil
const highlightText = (text, query) => {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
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

const Anbiyams = () => {
  const { lang, t } = useLang();
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState(() => new Set());
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimerRef = useRef(null);
  const searchInputRef = useRef(null);
  const sectionRef = useScrollReveal(0.08);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const totalStreetEntries = useMemo(
    () => anbiyams.reduce((sum, item) => sum + item.streets.length, 0),
    []
  );

  // Filter anbiyams by search query matching English/Tamil name or any street
  const { filteredAnbiyams, matchingStreetTotal } = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return {
        filteredAnbiyams: anbiyams.map((item) => ({ item, matchedStreetCount: 0 })),
        matchingStreetTotal: 0,
      };
    }

    const q = trimmed.toLowerCase();
    let streetHits = 0;
    const matched = [];

    for (const item of anbiyams) {
      const nameMatch =
        item.nameEn.toLowerCase().includes(q) ||
        item.nameTa.toLowerCase().includes(q);
      const matchedStreetCount = item.streets.reduce(
        (count, st) =>
          st.en.toLowerCase().includes(q) || st.ta.toLowerCase().includes(q)
            ? count + 1
            : count,
        0
      );

      if (nameMatch || matchedStreetCount > 0) {
        streetHits += matchedStreetCount;
        matched.push({ item, matchedStreetCount });
      }
    }

    return { filteredAnbiyams: matched, matchingStreetTotal: streetHits };
  }, [searchQuery]);

  const toggleAccordion = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const clearSearch = () => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  const handleCopyStreet = async (key, text) => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard access may be blocked in restricted contexts; ignore silently
    }
  };

  const hasQuery = searchQuery.trim().length > 0;

  return (
    <section
      id="anbiyams"
      className="anbiyams-section"
      ref={sectionRef}
      aria-labelledby="anbiyams-heading"
    >
      <div className="container">
        {/* A. Editorial Hero / Introduction */}
        <header className="anbiyam-hero text-center">
          <span className={`anbiyam-eyebrow${lang === "ta" ? " tamil-text" : ""}`}>
            {t("OUR PARISH COMMUNITY", "அடிப்படை கிறிஸ்தவ வாழ்வுச் சமூகம்")}
          </span>

          <h2
            id="anbiyams-heading"
            className={`anbiyam-hero-title${lang === "ta" ? " tamil-text" : ""}`}
          >
            {t("Our Anbiyams", "24 அன்பியங்கள் – தெரு விவரங்கள்")}
          </h2>

          {lang === "en" ? (
            <p className="anbiyam-hero-tamil tamil-text" lang="ta">
              24 அன்பியங்கள் – தெரு விவரங்கள்
            </p>
          ) : (
            <p className="anbiyam-hero-english" lang="en">
              Our Anbiyams
            </p>
          )}

          <div className="anbiyam-gold-divider" aria-hidden="true">
            <span className="anbiyam-gold-diamond" />
          </div>

          <p className={`anbiyam-hero-desc${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              "Our parish family is united across 24 neighbourhood communities (Anbiyams), gathering together in local prayer, mutual care, and Christian fellowship across Choolai.",
              "எங்கள் பங்கு சமூகம் 24 அன்பியங்களாகப் பிரிக்கப்பட்டு, அண்டைப்பகுதியில் செபத்திலும் சகோதரத்துவத்திலும் ஒன்றிணைந்து வாழ்கிறது."
            )}
          </p>
        </header>

        {/* B. Dynamic Statistics Strip */}
        <div
          className="anbiyam-stats-bar"
          aria-label={t("Anbiyam directory summary", "அன்பிய அடைவு சுருக்கம்")}
        >
          <div className="anbiyam-stat-item">
            <span className="anbiyam-stat-value">{anbiyams.length}</span>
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
        </div>

        {/* C. Search Section */}
        <div className="anbiyam-search-wrap">
          <div className="anbiyam-search-box">
            <Search className="anbiyam-search-icon" size={18} aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              inputMode="search"
              className={`anbiyam-search-input${lang === "ta" ? " tamil-text" : ""}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                "Search by Anbiyam or street in English or Tamil (e.g., Kalathiyappa, KM Garden)...",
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
                onClick={clearSearch}
                aria-label={t("Clear search", "தேடலை அழிக்கவும்")}
                title={t("Clear search", "தேடலை அழிக்கவும்")}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="anbiyam-search-meta" aria-live="polite">
            <span className={`anbiyam-search-count${lang === "ta" ? " tamil-text" : ""}`}>
              {hasQuery ? (
                matchingStreetTotal > 0 ? (
                  t(
                    `Showing ${filteredAnbiyams.length} of ${anbiyams.length} Anbiyams (${matchingStreetTotal} matching ${matchingStreetTotal === 1 ? "street" : "streets"})`,
                    `${anbiyams.length} அன்பியங்களில் ${filteredAnbiyams.length} காட்டப்படுகிறது (${matchingStreetTotal} பொருந்தும் தெரு பதிவுகள்)`
                  )
                ) : (
                  t(
                    `Showing ${filteredAnbiyams.length} of ${anbiyams.length} Anbiyams`,
                    `${anbiyams.length} அன்பியங்களில் ${filteredAnbiyams.length} காட்டப்படுகிறது`
                  )
                )
              ) : (
                t(
                  `Showing all ${anbiyams.length} Anbiyams — select a community to view streets`,
                  `அனைத்து ${anbiyams.length} அன்பியங்களும் — தெருக்களைக் காண ஒன்றைத் தேர்ந்தெடுக்கவும்`
                )
              )}
            </span>

            <div className="anbiyam-meta-actions">
              {hasQuery && (
                <button
                  type="button"
                  className={`anbiyam-text-action${lang === "ta" ? " tamil-text" : ""}`}
                  onClick={clearSearch}
                >
                  {t("Clear search", "தேடலை அழிக்கவும்")}
                </button>
              )}
              {expandedIds.size > 0 && (
                <button
                  type="button"
                  className={`anbiyam-text-action${lang === "ta" ? " tamil-text" : ""}`}
                  onClick={collapseAll}
                >
                  {t("Collapse all", "அனைத்தையும் மூடு")}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* D. Anbiyam Directory Cards Grid */}
        <div className="anbiyams-grid">
          {filteredAnbiyams.length === 0 ? (
            <div className="anbiyam-empty-box">
              <Home className="anbiyam-empty-icon" size={40} strokeWidth={1.6} aria-hidden="true" />
              <p className={`anbiyam-empty-text${lang === "ta" ? " tamil-text" : ""}`}>
                {t(
                  `No Anbiyam or street matching "${searchQuery}". Please check your search term.`,
                  `"${searchQuery}" என்ற தேடலுக்குரிய அன்பியம் அல்லது தெரு கிடைக்கவில்லை. தயவுசெய்து மீண்டும் சரிபார்க்கவும்.`
                )}
              </p>
              <button
                type="button"
                className={`anbiyam-empty-btn${lang === "ta" ? " tamil-text" : ""}`}
                onClick={clearSearch}
              >
                {t("Clear Search", "தேடலை அழிக்கவும்")}
              </button>
            </div>
                                  </a>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default Anbiyams;
