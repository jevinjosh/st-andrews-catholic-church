import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, createScope, onScroll } from "animejs";
import { ArrowRight, BellRing, CalendarDays, Clock, Cross, Sun, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const CardWatermark = ({ type }) => {
  if (type === "sunday") {
    return (
      <svg className="schedule-card-watermark" viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="34" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="90" cy="90" r="52" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <path
          d="M90 14V34M90 146V166M14 90H34M146 90H166M36 36L50 50M130 130L144 144M144 36L130 50M50 130L36 144"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "weekday") {
    return (
      <svg className="schedule-card-watermark" viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <rect x="28" y="36" width="124" height="112" rx="18" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M28 70H152M62 22V48M118 22V48M56 96H76M86 96H106M116 96H126M56 120H76M86 120H106"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "adoration") {
    return (
      <svg className="schedule-card-watermark" viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <circle cx="90" cy="82" r="46" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 5" />
        <path
          d="M90 26V154M52 72H128M72 154H108"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="90" cy="72" r="14" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg className="schedule-card-watermark" viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <path
        d="M42 148V84C42 54 64 32 90 32C116 32 138 54 138 84V148"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M64 148V92C64 74 76 62 90 62C104 62 116 74 116 92V148M90 16V32M82 22H98"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

const Schedule = () => {
  const { t } = useLang();
  const sectionRef = useScrollReveal(0.1);
  const gridRef = useRef(null);
  const cardRefs = useRef({});
  const cardAnimsRef = useRef({});
  const [openCards, setOpenCards] = useState({});
  const [lastToggle, setLastToggle] = useState(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const clearTransform = (selector) => {
      grid.querySelectorAll(selector).forEach((el) => {
        el.style.removeProperty("transform");
      });
    };

    const scope = createScope({ root: gridRef }).add(() => {
      const scrollTrigger = () =>
        onScroll({
          target: grid,
          enter: "bottom-=60 top",
          leave: "top bottom",
          sync: "restart complete restart reset",
          repeat: true,
        });

      animate(".schedule-card", {
        opacity: [0, 1],
        y: (_el, index) => [-46 - index * 16, 0],
        x: (_el, index, targets) => [(index - (targets.length - 1) / 2) * 28, 0],
        scale: (_el, index) => [0.94 + index * 0.01, 1],
        duration: (_el, index) => 760 + index * 110,
        delay: (_el, index) => index * 110,
        ease: "outBack(1.3)",
        autoplay: scrollTrigger(),
        onComplete: () => clearTransform(".schedule-card"),
      });

      animate(".schedule-icon", {
        rotate: (_el, index) => [index % 2 === 0 ? -28 : 28, 0],
        scale: (_el, index) => [0.7 + index * 0.05, 1],
        duration: (_el, index) => 620 + index * 80,
        delay: (_el, index) => 180 + index * 120,
        ease: "outBack(1.7)",
        autoplay: scrollTrigger(),
        onComplete: () => clearTransform(".schedule-icon"),
      });
    });

    return () => scope.revert();
  }, []);

  useLayoutEffect(() => {
    if (!lastToggle) return;
    const { cardId, opening } = lastToggle;
    const cardEl = cardRefs.current[cardId];
    if (!cardEl) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Cancel any active animation on this card before starting the new transition
    const prevAnims = cardAnimsRef.current[cardId];
    if (prevAnims) {
      prevAnims.forEach((anim) => anim?.pause());
    }

    const activeAnims = [];
    const frontEl = cardEl.querySelector(".schedule-front-face");
    const panelEl = cardEl.querySelector(".schedule-timings-face");
    const rows = Array.from(
      cardEl.querySelectorAll(".time-item, .procession-date-inline, .procession-info")
    );

    activeAnims.push(
      animate(cardEl, {
        y: [0, 5, 0],
        scale: [1, 0.985, 1],
        duration: 280,
        ease: "outCubic",
        onComplete: () => cardEl.style.removeProperty("transform"),
      })
    );

    if (opening) {
      if (frontEl) {
        frontEl.style.removeProperty("opacity");
        frontEl.style.removeProperty("transform");
      }

      if (panelEl) {
        activeAnims.push(
          animate(panelEl, {
            opacity: [0, 1],
            y: [-14, 0],
            duration: 230,
            ease: "outCubic",
            onComplete: () => {
              panelEl.style.removeProperty("transform");
              panelEl.style.removeProperty("opacity");
            },
          })
        );
      }

      if (rows.length > 0) {
        activeAnims.push(
          animate(rows, {
            opacity: [0, 1],
            y: (_el, index) => [-14 - index * 5, 0],
            scale: [0.97, 1],
            duration: (_el, index) => 290 + index * 40,
            delay: (_el, index) => 30 + index * 45,
            ease: "outBack(1.2)",
            onComplete: () => {
              rows.forEach((row) => {
                row.style.removeProperty("transform");
                row.style.removeProperty("opacity");
              });
            },
          })
        );
      }
    } else {
      if (panelEl) {
        panelEl.style.removeProperty("opacity");
        panelEl.style.removeProperty("transform");
      }
      rows.forEach((row) => {
        row.style.removeProperty("opacity");
        row.style.removeProperty("transform");
      });

      if (frontEl) {
        activeAnims.push(
          animate(frontEl, {
            opacity: [0, 1],
            y: [-14, 0],
            duration: 220,
            ease: "outCubic",
            onComplete: () => {
              frontEl.style.removeProperty("transform");
              frontEl.style.removeProperty("opacity");
            },
          })
        );
      }
    }

    cardAnimsRef.current[cardId] = activeAnims;
  }, [lastToggle]);

  const setCardOpen = (cardId, nextOpen) => {
    setOpenCards((prev) => {
      if (Boolean(prev[cardId]) === nextOpen) return prev;
      return { ...prev, [cardId]: nextOpen };
    });
    setLastToggle({ cardId, opening: nextOpen });
  };

  return (
    <section id="schedule" className="schedule-section" ref={sectionRef} aria-labelledby="schedule-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("LITURGICAL WORSHIP & DEVOTION", "திருப்பலி மற்றும் வழிபாட்டு நேரம்")}
          </span>
          <h2 id="schedule-heading" className="section-title">
            {t("Mass & Devotion Schedule", "திருப்பலி மற்றும் ஆராதனை அட்டவணை")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Come and join us in the celebration of the Holy Eucharist and prayers throughout the week.",
              "வாரத்தின் அனைத்து நாட்களிலும் எங்களோடு இணைந்து திருப்பலி மற்றும் செப வழிபாட்டில் பங்கேற்க அன்போடு அழைக்கிறோம்."
            )}
          </p>
        </div>

        {/* Schedule Columns Row */}
        <div className="schedule-grid" ref={gridRef}>
          {/* Sunday Masses */}
          <article
            ref={(el) => {
              cardRefs.current.sunday = el;
            }}
            className={`schedule-card schedule-card-sunday${openCards.sunday ? " is-open" : ""}`}
          >
            <CardWatermark type="sunday" />

            <div className="schedule-card-stage">
              <div className="schedule-front-face" aria-hidden={Boolean(openCards.sunday)}>
                <div className="schedule-icon-ring" aria-hidden="true">
                  <Sun className="schedule-icon" />
                </div>
                <span className="schedule-badge">{t("Weekly Worship", "வாராந்திர வழிபாடு")}</span>
                <h3 className="schedule-card-title">{t("Sunday Masses", "ஞாயிறு திருப்பலிகள்")}</h3>
                <span className="schedule-ornament" aria-hidden="true" />
                <div className="schedule-preview-meta">
                  <span className="schedule-preview-time">
                    <Clock size={14} aria-hidden="true" />
                    <span>05:30 AM – 05:30 PM</span>
                  </span>
                  <div className="schedule-preview-tags">
                    <span className="lang-tag tag-tamil">தமிழ்</span>
                    <span className="lang-tag tag-english">English</span>
                  </div>
                  <p className="schedule-preview-note">
                    {t("4 Holy Masses every Sunday", "ஒவ்வொரு ஞாயிறும் 4 திருப்பலிகள்")}
                  </p>
                </div>
                <button
                  type="button"
                  className="schedule-toggle-pill"
                  onClick={() => setCardOpen("sunday", true)}
                  aria-expanded={Boolean(openCards.sunday)}
                  aria-controls="schedule-panel-sunday"
                >
                  <span>{t("View Timings", "நேரங்களைக் காண்க")}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>

              <div
                id="schedule-panel-sunday"
                className="schedule-timings-face"
                aria-hidden={!openCards.sunday}
              >
                <div className="schedule-timings-topbar">
                  <div className="schedule-timings-heading">
                    <Sun size={16} aria-hidden="true" />
                    <h4>{t("Sunday Masses", "ஞாயிறு திருப்பலிகள்")}</h4>
                  </div>
                  <button
                    type="button"
                    className="schedule-close-pill"
                    onClick={() => setCardOpen("sunday", false)}
                    aria-label={t("Hide Sunday Mass timings", "ஞாயிறு திருப்பலி நேரங்களை மறை")}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <ul className="time-list">
                  <li className="time-item">
                    <div className="time-val">05:30 AM</div>
                    <div className="time-desc">
                      <span className="lang-tag tag-tamil">தமிழ்</span>
                      <span className="mass-title">{t("Early Morning Mass", "காலை திருப்பலி")}</span>
                    </div>
                  </li>
                  <li className="time-item">
                    <div className="time-val">07:15 AM</div>
                    <div className="time-desc">
                      <span className="lang-tag tag-tamil">தமிழ்</span>
                      <span className="mass-title">{t("Morning Holy Mass", "காலைத் திருப்பலி")}</span>
                    </div>
                  </li>
                  <li className="time-item">
                    <div className="time-val">09:00 AM</div>
                    <div className="time-desc">
                      <span className="lang-tag tag-english">English</span>
                      <span className="mass-title">{t("Solemn Mass", "ஆங்கில திருப்பலி")}</span>
                    </div>
                  </li>
                  <li className="time-item">
                    <div className="time-val">05:30 PM</div>
                    <div className="time-desc">
                      <span className="lang-tag tag-english">English</span>
                      <span className="mass-title">{t("Evening Holy Mass", "மாலை திருப்பலி")}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </article>

          {/* Weekday Masses */}
          <article
            ref={(el) => {
              cardRefs.current.weekday = el;
            }}
            className={`schedule-card schedule-card-weekday${openCards.weekday ? " is-open" : ""}`}
          >
            <CardWatermark type="weekday" />

            <div className="schedule-card-stage">
              <div className="schedule-front-face" aria-hidden={Boolean(openCards.weekday)}>
                <div className="schedule-icon-ring" aria-hidden="true">
                  <CalendarDays className="schedule-icon" />
                </div>
                <span className="schedule-badge badge-burgundy">{t("Daily Mass", "தினசரி திருப்பலி")}</span>
                <h3 className="schedule-card-title">{t("Weekday & Saturday Masses", "வார நாட்கள் மற்றும் சனிக்கிழமை")}</h3>
                <span className="schedule-ornament" aria-hidden="true" />
                <div className="schedule-preview-meta">
                  <span className="schedule-preview-time">
                    <Clock size={14} aria-hidden="true" />
                    <span>06:30 AM &amp; 06:30 PM</span>
                  </span>
                  <div className="schedule-preview-tags">
                    <span className="lang-tag tag-tamil">தமிழ்</span>
                    <span className="lang-tag tag-english">English</span>
                  </div>
                  <p className="schedule-preview-note">
                    {t("Daily morning & Saturday anticipated", "தினசரி காலை & சனி மாலை திருப்பலி")}
                  </p>
                </div>
                <button
                  type="button"
                  className="schedule-toggle-pill"
                  onClick={() => setCardOpen("weekday", true)}
                  aria-expanded={Boolean(openCards.weekday)}
                  aria-controls="schedule-panel-weekday"
                >
                  <span>{t("View Timings", "நேரங்களைக் காண்க")}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>

              <div
                id="schedule-panel-weekday"
                className="schedule-timings-face"
                aria-hidden={!openCards.weekday}
              >
                <div className="schedule-timings-topbar">
                  <div className="schedule-timings-heading">
                    <CalendarDays size={16} aria-hidden="true" />
                    <h4>{t("Weekday & Saturday", "வார நாட்கள் & சனி")}</h4>
                  </div>
                  <button
                    type="button"
                    className="schedule-close-pill"
                    onClick={() => setCardOpen("weekday", false)}
                    aria-label={t("Hide Weekday Mass timings", "வார நாட்கள் திருப்பலி நேரங்களை மறை")}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <ul className="time-list">
                  <li className="time-item">
                    <div className="time-val">06:30 AM</div>
                    <div className="time-desc">
                      <div className="lang-tags-row">
                        <span className="lang-tag tag-tamil">தமிழ்</span>
                        <span className="lang-tag tag-english">English</span>
                      </div>
                      <span className="mass-title">
                        {t("Monday – Saturday Mass (Alternative Days)", "திங்கள் – சனி திருப்பலி (மாற்று நாட்களில் தமிழ் & ஆங்கிலம்)")}
                      </span>
                    </div>
                  </li>
                  <li className="time-item">
                    <div className="time-val">06:30 PM</div>
                    <div className="time-desc">
                      <span className="lang-tag tag-special">{t("Saturday Evening", "சனிக்கிழமை மாலை")}</span>
                      <span className="mass-title">{t("Saturday Anticipated Mass", "சனிக்கிழமை மாலை திருப்பலி")}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </article>

          {/* Eucharistic Adoration */}
          <article
            ref={(el) => {
              cardRefs.current.adoration = el;
            }}
            className={`schedule-card schedule-card-adoration${openCards.adoration ? " is-open" : ""}`}
          >
            <CardWatermark type="adoration" />

            <div className="schedule-card-stage">
              <div className="schedule-front-face" aria-hidden={Boolean(openCards.adoration)}>
                <div className="schedule-icon-ring" aria-hidden="true">
                  <Cross className="schedule-icon" />
                </div>
                <span className="schedule-badge badge-gold">{t("Holy Adoration", "பரிசுத்த ஆராதனை")}</span>
                <h3 className="schedule-card-title">{t("Eucharistic Adoration", "நற்கருணை ஆராதனை")}</h3>
                <span className="schedule-ornament" aria-hidden="true" />
                <div className="schedule-preview-meta">
                  <span className="schedule-preview-time">
                    <Clock size={14} aria-hidden="true" />
                    <span>{t("Fridays & 1st Wednesday", "வெள்ளி & முதல் புதன்")}</span>
                  </span>
                  <div className="schedule-preview-tags">
                    <span className="lang-tag tag-tamil">தமிழ்</span>
                    <span className="lang-tag tag-english">English</span>
                  </div>
                  <p className="schedule-preview-note">
                    {t("Weekly & 1st Friday special adoration", "வாராந்திர & முதல் வெள்ளி சிறப்பு ஆராதனை")}
                  </p>
                </div>
                <button
                  type="button"
                  className="schedule-toggle-pill"
                  onClick={() => setCardOpen("adoration", true)}
                  aria-expanded={Boolean(openCards.adoration)}
                  aria-controls="schedule-panel-adoration"
                >
                  <span>{t("View Timings", "நேரங்களைக் காண்க")}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>

              <div
                id="schedule-panel-adoration"
                className="schedule-timings-face"
                aria-hidden={!openCards.adoration}
              >
                <div className="schedule-timings-topbar">
                  <div className="schedule-timings-heading">
                    <Cross size={16} aria-hidden="true" />
                    <h4>{t("Eucharistic Adoration", "நற்கருணை ஆராதனை")}</h4>
                  </div>
                  <button
                    type="button"
                    className="schedule-close-pill"
                    onClick={() => setCardOpen("adoration", false)}
                    aria-label={t("Hide Adoration timings", "ஆராதனை நேரங்களை மறை")}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <ul className="time-list">
                  <li className="time-item">
                    <div className="time-val">
                      <span className="day-highlight">{t("Every Friday", "ஒவ்வொரு வெள்ளிக்கிழமை")}</span>
                    </div>
                    <div className="time-desc">
                      <span className="lang-tag tag-tamil">தமிழ்</span>
                      <span className="mass-title">{t("Eucharistic Adoration (Tamil)", "நற்கருணை ஆராதனை (தமிழ்)")}</span>
                    </div>
                  </li>
                  <li className="time-item">
                    <div className="time-val">
                      <span className="day-highlight">{t("1st Wednesday", "முதல் புதன்கிழமை")}</span>
                    </div>
                    <div className="time-desc">
                      <span className="lang-tag tag-english">English</span>
                      <span className="mass-title">{t("Eucharistic Adoration (English)", "நற்கருணை ஆராதனை (ஆங்கிலம்)")}</span>
                    </div>
                  </li>
                  <li className="time-item highlight-subitem">
                    <div className="time-val">
                      <span className="day-highlight special-day">{t("1st Friday", "முதல் வெள்ளிக்கிழமை")}</span>
                    </div>
                    <div className="time-desc">
                      <span className="lang-tag tag-special">{t("Special", "சிறப்பு")}</span>
                      <span className="mass-title">
                        <strong>{t("Special Eucharistic Adoration", "சிறப்பு நற்கருணை ஆராதனை")}</strong>
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </article>

          {/* St. Andrew's Special Car Procession */}
          <article
            ref={(el) => {
              cardRefs.current.procession = el;
            }}
            className={`schedule-card procession-card schedule-card-procession${openCards.procession ? " is-open" : ""}`}
          >
            <CardWatermark type="procession" />

            <div className="schedule-card-stage">
              <div className="schedule-front-face" aria-hidden={Boolean(openCards.procession)}>
                <div className="schedule-icon-ring" aria-hidden="true">
                  <BellRing className="schedule-icon" />
                </div>
                <span className="schedule-badge badge-red">{t("Every 30th", "ஒவ்வொரு 30-ஆம் தேதியும்")}</span>
                <h3 className="schedule-card-title">{t("Monthly Car Procession", "மாதாந்திர தேர்பவனி")}</h3>
                <span className="schedule-ornament" aria-hidden="true" />
                <div className="schedule-preview-meta">
                  <span className="schedule-preview-time">
                    <Clock size={14} aria-hidden="true" />
                    <span>{t("30th • 06:30 PM", "30-ஆம் தேதி • மாலை 6:30")}</span>
                  </span>
                  <div className="schedule-preview-tags">
                    <span className="lang-tag tag-special">{t("Patron Devotion", "பாதுகாவலர் பக்தி")}</span>
                  </div>
                  <p className="schedule-preview-note">
                    {t("Holy Mass & solemn car procession", "திருப்பலி & சிறப்பு தேர்பவனி")}
                  </p>
                </div>
                <button
                  type="button"
                  className="schedule-toggle-pill"
                  onClick={() => setCardOpen("procession", true)}
                  aria-expanded={Boolean(openCards.procession)}
                  aria-controls="schedule-panel-procession"
                >
                  <span>{t("View Timings", "நேரங்களைக் காண்க")}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>

              <div
                id="schedule-panel-procession"
                className="schedule-timings-face"
                aria-hidden={!openCards.procession}
              >
                <div className="schedule-timings-topbar">
                  <div className="schedule-timings-heading">
                    <BellRing size={16} aria-hidden="true" />
                    <h4>{t("Car Procession", "சிறப்பு தேர்பவனி")}</h4>
                  </div>
                  <button
                    type="button"
                    className="schedule-close-pill"
                    onClick={() => setCardOpen("procession", false)}
                    aria-label={t("Hide Procession details", "தேர்பவனி விவரங்களை மறை")}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <div className="procession-body">
                  <div className="procession-date-inline">
                    <span className="procession-day">{t("30th", "30")}</span>
                    <span className="procession-month">{t("Every Month", "ஒவ்வொரு மாதமும்")}</span>
                  </div>
                  <div className="procession-info">
                    <h4>{t("St. Andrew's Special Car Procession", "புனித அந்திரேயா சிறப்பு தேர்பவனி")}</h4>
                    <p className="procession-time">
                      <strong>06:30 PM</strong> — {t("Preceded by Holy Mass", "திருப்பலியைத் தொடர்ந்து நடைபெறும்")}
                    </p>
                    <p className="procession-note">
                      {t(
                        "A cherished monthly tradition invoking the intercession of our patron St. Andrew the Apostle through solemn prayer and devotion.",
                        "நமது பாதுகாவலர் புனித அந்திரேயா திருத்தூதரின் பரிந்துரையை நாடி ஒவ்வொரு மாதமும் 30-ஆம் தேதி நடைபெறும் சிறப்பு திருவிழா தேர்பவனி."
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
