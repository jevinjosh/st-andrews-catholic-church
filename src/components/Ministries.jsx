import React, { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cross,
  Hammer,
  HeartHandshake,
  Music,
  Scale,
  Sparkles,
  Users,
  ZoomIn,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import { ministries } from "../data/ministries";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ImageLightbox from "./ImageLightbox";

const MINISTRY_ICONS = {
  cross: Cross,
  users: Users,
  "book-open": BookOpen,
  hammer: Hammer,
  "heart-handshake": HeartHandshake,
  sparkles: Sparkles,
  music: Music,
  scale: Scale,
};

const FILTER_TABS = [
  { id: "all", en: "All Ministries", ta: "அனைத்தும்" },
  { id: "liturgy", en: "Liturgy & Music", ta: "வழிபாடு & இசை" },
  { id: "formation", en: "Faith & Youth", ta: "நம்பிக்கை & இளையோர்" },
  { id: "outreach", en: "Charity & Justice", ta: "சேவை & நீதி" },
];

const GROUP_MAP = {
  1: "liturgy",
  "choir-en": "liturgy",
  "choir-ta": "liturgy",
  2: "formation",
  3: "formation",
  6: "formation",
  4: "outreach",
  5: "outreach",
  8: "outreach",
};

const Ministries = () => {
  const { lang, t } = useLang();
  const { pathname } = useLocation();
  const sectionRef = useScrollReveal(0.06);
  const spotlightRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedKey, setSelectedKey] = useState("min-1");
  const [lightboxImage, setLightboxImage] = useState(null);

  const ministryItems = useMemo(() => {
    const list = [];
    for (const min of ministries) {
      if (min.id === 7) {
        list.push({
          key: "choir-en",
          group: GROUP_MAP["choir-en"],
          icon: "music",
          image: "/assets/images/english-choir.png",
          nameEn: "English Choir",
          nameTa: "ஆங்கில குழுமம்",
          categoryEn: "Liturgical Music",
          categoryTa: "வழிபாட்டு இசை",
          descEn: "A vibrant singing ministry leading sacred music and hymns for weekend English liturgies and parish celebrations.",
          descTa: "வார இறுதியில் ஆங்கில வழிபாட்டு சேவைகள் மற்றும் திருவிழாக்களுக்கு செழுமையான பாடல் சேவை.",
          leadersEn: [
            { role: "Heads", name: "Mr. Kevin Morais & Mr. Leander Morais" },
          ],
          leadersTa: [
            { role: "தலைவர்கள்", name: "திரு. கெவின் மோரைஸ் & திரு. லியாண்டர் மோரைஸ்" },
          ],
        });
        list.push({
          key: "choir-ta",
          group: GROUP_MAP["choir-ta"],
          icon: "music",
          image: "/assets/images/tamil-choir.png",
          nameEn: "Tamil Choir",
          nameTa: "தமிழ் குழுமம்",
          categoryEn: "Liturgical Music",
          categoryTa: "வழிபாட்டு இசை",
          descEn: "Sacred hymns and traditional Tamil devotional singing for Sunday Masses, Adoration, and parish feasts.",
          descTa: "தமிழ் திருப்பலிகள், ஆராதனை மற்றும் திருவிழாக்களுக்கான புனிதப் பாடல்கள்.",
          leadersEn: [
            { role: "Heads", name: "Mr. Francis & Mr. Joseph Peter Rayan" },
          ],
          leadersTa: [
            { role: "தலைவர்கள்", name: "திரு. பிரான்சிஸ் & திரு. ஜோசப் பீட்டர் ரயன்" },
          ],
        });
        continue;
      }

      const image =
        min.id === 2
          ? "/assets/images/youth-ministry.jpe"
          : min.id === 4
            ? "/assets/images/christian-workers-movement.png"
            : "/assets/images/church-hero.png";

      list.push({
        key: `min-${min.id}`,
        group: GROUP_MAP[min.id] || "outreach",
        icon: min.icon,
        image,
        nameEn: min.nameEn,
        nameTa: min.nameTa,
        categoryEn: min.categoryEn,
        categoryTa: min.categoryTa,
        descEn: min.descEn,
        descTa: min.descTa,
        leadersEn: min.leadersEn,
        leadersTa: min.leadersTa,
      });
    }
    return list;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return ministryItems;
    return ministryItems.filter((item) => item.group === activeFilter);
  }, [activeFilter, ministryItems]);

  const activeIndex = useMemo(() => {
    const idx = filteredItems.findIndex((item) => item.key === selectedKey);
    return idx >= 0 ? idx : 0;
  }, [filteredItems, selectedKey]);

  const activeItem = filteredItems[activeIndex] || ministryItems[0];

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextList =
      filterId === "all"
        ? ministryItems
        : ministryItems.filter((item) => item.group === filterId);
    if (nextList.length > 0 && !nextList.some((item) => item.key === selectedKey)) {
      setSelectedKey(nextList[0].key);
    }
  };

  const handleSelectRow = (key) => {
    setSelectedKey(key);
    if (window.innerWidth <= 1024 && spotlightRef.current) {
      const rect = spotlightRef.current.getBoundingClientRect();
      if (rect.top < 80 || rect.bottom > window.innerHeight) {
        spotlightRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  };

  const handleStep = (delta) => {
    if (filteredItems.length === 0) return;
    const nextIdx = (activeIndex + delta + filteredItems.length) % filteredItems.length;
    setSelectedKey(filteredItems[nextIdx].key);
  };

  const scrollToContact = (e) => {
    if (pathname !== "/") return;
    const el = document.getElementById("contact");
    if (!el) return;
    e.preventDefault();
    const headerH = document.getElementById("site-header")?.offsetHeight || 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const activeName = lang === "en" ? activeItem.nameEn : activeItem.nameTa;
  const activeCategory = lang === "en" ? activeItem.categoryEn : activeItem.categoryTa;
  const activeDesc = lang === "en" ? activeItem.descEn : activeItem.descTa;
  const activeLeaders = lang === "en" ? activeItem.leadersEn : activeItem.leadersTa;
  const ActiveIcon = MINISTRY_ICONS[activeItem.icon] || Cross;

  const indexLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(filteredItems.length).padStart(2, "0");

  return (
    <section
      id="ministries"
      className="ministries-section"
      ref={sectionRef}
      aria-labelledby="ministries-heading"
    >
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("ACTIVE IN FAITH & SERVICE", "நம்பிக்கை மற்றும் சேவையில் சுறுசுறுப்புடன்")}
          </span>
          <h2 id="ministries-heading" className="section-title">
            {t("Parish Ministries & Pious Associations", "பங்கு அமைப்புகள் மற்றும் பக்த சபைகள்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Every parishioner is invited to share their God-given gifts through our diverse ministries and movements.",
              "இறைவன் வழங்கிய கொடைகளை பகிர்ந்து கொள்ள அனைத்து பங்கு மக்களும் எங்கள் பல்வேறு அமைப்புகளில் பங்கேற்க அழைக்கப்படுகிறார்கள்."
            )}
          </p>
        </div>

        {/* Minimal Editorial Underline Filter Tabs */}
        <div
          className="ministries-filter-bar"
          role="tablist"
          aria-label={t("Filter parish ministries", "பங்கு அமைப்புகளை வகைப்படுத்து")}
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === "all"
                ? ministryItems.length
                : ministryItems.filter((item) => item.group === tab.id).length;
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`ministries-filter-tab${isSelected ? " active" : ""}${lang === "ta" ? " tamil-text" : ""}`}
                onClick={() => handleFilterChange(tab.id)}
              >
                <span>{lang === "en" ? tab.en : tab.ta}</span>
                <span className="ministries-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Two-Pane Interactive Editorial Index + Spotlight Dossier */}
        <div className="ministries-editorial-grid">
          {/* Right Spotlight appears cleanly on mobile top via CSS order or left index on desktop */}
          <div className="ministries-index-list" role="list">
            {filteredItems.map((item, idx) => {
              const name = lang === "en" ? item.nameEn : item.nameTa;
              const category = lang === "en" ? item.categoryEn : item.categoryTa;
              const leaders = lang === "en" ? item.leadersEn : item.leadersTa;
              const leadPreview =
                leaders.length > 0
                  ? leaders[0].name
                  : t("Parish Pastoral Leadership", "பங்கு மேய்ப்புப் பணி தலைமை");
              const isSelected = item.key === activeItem.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  style={{ "--row-delay": `${idx * 45}ms` }}
                  className={`ministry-index-row${isSelected ? " active" : ""}`}
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => handleSelectRow(item.key)}
                >
                  <span className="ministry-index-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span className="ministry-index-main">
                    <span className={`ministry-index-title${lang === "ta" ? " tamil-text" : ""}`}>
                      {name}
                    </span>
                    <span className={`ministry-index-meta${lang === "ta" ? " tamil-text" : ""}`}>
                      {category} · {leadPreview}
                    </span>
                  </span>

                  <ChevronRight size={17} className="ministry-index-arrow" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <aside
            ref={spotlightRef}
            className="ministry-spotlight-panel"
            aria-live="polite"
          >
            <div key={activeItem.key} className="ministry-spotlight-inner">
              <div className="ministry-spotlight-media">
                <img
                  src={activeItem.image}
                  alt={activeName}
                  className="ministry-spotlight-photo"
                  loading="eager"
                />
                <button
                  type="button"
                  className="ministry-spotlight-zoom"
                  aria-label={t(`Enlarge ${activeName} photo`, `${activeName} படத்தை பெரிதாக்கு`)}
                  onClick={() => setLightboxImage({ image: activeItem.image, alt: activeName })}
                >
                  <ZoomIn size={15} aria-hidden="true" />
                  <span>{t("Enlarge", "பெரிதாக்கு")}</span>
                </button>
              </div>

              <div className="ministry-spotlight-body">
                <div className="ministry-spotlight-kicker-row">
                  <span className="ministry-spotlight-icon" aria-hidden="true">
                    <ActiveIcon size={16} />
                  </span>
                  <span className={`ministry-spotlight-kicker${lang === "ta" ? " tamil-text" : ""}`}>
                    {activeCategory}
                  </span>
                  <span className="ministry-spotlight-counter">
                    {indexLabel} / {totalLabel}
                  </span>
                </div>

                <h3 className={`ministry-spotlight-title${lang === "ta" ? " tamil-text" : ""}`}>
                  {activeName}
                </h3>

                <p className={`ministry-spotlight-desc${lang === "ta" ? " tamil-text" : ""}`}>
                  {activeDesc}
                </p>

                <div className="ministry-spotlight-roster">
                  <span className={`ministry-roster-heading${lang === "ta" ? " tamil-text" : ""}`}>
                    {t("Leadership & Coordinators", "பொறுப்பாளர்கள்")}
                  </span>
                  {activeLeaders.length > 0 ? (
                    <ul className="ministry-roster-list">
                      {activeLeaders.map((ldr, idx) => (
                        <li key={idx} className="ministry-roster-item">
                          {ldr.role && (
                            <span className={`ministry-roster-role${lang === "ta" ? " tamil-text" : ""}`}>
                              {ldr.role}
                            </span>
                          )}
                          <span className={`ministry-roster-name${lang === "ta" ? " tamil-text" : ""}`}>
                            {ldr.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={`ministry-roster-empty${lang === "ta" ? " tamil-text" : ""}`}>
                      {t(
                        "Coordinated directly through the Parish Pastoral Office.",
                        "பங்கு அருட்பணி அலுவலகத்தின் நேரடி வழிகாட்டுதலில் செயல்படுகிறது."
                      )}
                    </p>
                  )}
                </div>

                <div className="ministry-spotlight-footer">
                  <Link
                    to="/contact"
                    onClick={scrollToContact}
                    className={`ministry-spotlight-cta${lang === "ta" ? " tamil-text" : ""}`}
                  >
                    <span>{t("Inquire to Join", "பங்கேற்க தொடர்பு கொள்ள")}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  <div className="ministry-spotlight-nav">
                    <button
                      type="button"
                      className="ministry-step-btn"
                      onClick={() => handleStep(-1)}
                      aria-label={t("Previous ministry", "முந்தைய அமைப்பு")}
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="ministry-step-btn"
                      onClick={() => handleStep(1)}
                      aria-label={t("Next ministry", "அடுத்த அமைப்பு")}
                    >
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {lightboxImage && (
        <ImageLightbox
          image={lightboxImage.image}
          alt={lightboxImage.alt}
          lang={lang}
          onClose={() => setLightboxImage(null)}
        />
      )}
    </section>
  );
};

export default Ministries;
