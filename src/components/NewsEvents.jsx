import React, { useEffect, useRef, useState } from "react";
import { animate, createScope, onScroll } from "animejs";
import { ArrowRight, CalendarDays, Newspaper, Sparkles, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { announcements } from "../data/announcements";
import { useScrollReveal } from "../hooks/useScrollReveal";

const dailyUpdates = [
  {
    en: "Next Parish Feast: Nov 27–29, 2026 • 196th Annual Feast of St. Andrew",
    ta: "அடுத்த பங்கு திருவிழா: நவம்பர் 27–29, 2026 • புனித அந்திரேயா 196-ஆம் ஆண்டு பெருவிழா",
  },
  {
    en: "Mass timings updated weekly for Sundays and feast days.",
    ta: "ஞாயிறு மற்றும் திருவிழா நாட்களுக்கு திருப்பலி நேரங்கள் வாரந்தோறும் புதுப்பிக்கப்படும்.",
  },
  {
    en: "Eucharistic adoration every Friday and first Wednesday.",
    ta: "ஒவ்வொரு வெள்ளிக்கிழமை மற்றும் முதல் புதன்கிழமைகளில் நற்கருணை ஆராதனை.",
  },
  {
    en: "Monthly car procession on the 30th • 6:30 PM.",
    ta: "மாதாந்திர தேர்பவனி • 30-ஆம் தேதி • மாலை 6:30.",
  },
];

const FEAST_HIGHLIGHTS = [
  { dayEn: "Nov 27", dayTa: "நவ 27", labelEn: "Flag Hoisting & Procession", labelTa: "கொடியேற்றம் & கொடி பவனி" },
  { dayEn: "Nov 28", dayTa: "நவ 28", labelEn: "Eucharistic Day", labelTa: "நற்கருணை நாள்" },
  { dayEn: "Nov 29", dayTa: "நவ 29", labelEn: "Feast & Grand Car Procession", labelTa: "திருவிழா & தேர் பவனி" },
];

const NewsEvents = () => {
  const { lang, t } = useLang();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const sectionRef = useScrollReveal(0.08);
  const gridRef = useRef(null);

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
        el.style.removeProperty("opacity");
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

      animate(".news-card", {
        opacity: [0, 1],
        y: [34, 0],
        scale: [0.96, 1],
        duration: 700,
        ease: "outBack(1.2)",
        autoplay: scrollTrigger(),
        onComplete: () => clearTransform(".news-card"),
      });

      animate(".news-highlight-chip", {
        opacity: [0, 1],
        x: (_el, index) => [18 + index * 6, 0],
        duration: (_el, index) => 460 + index * 60,
        delay: (_el, index) => 160 + index * 90,
        ease: "outBack(1.3)",
        autoplay: scrollTrigger(),
        onComplete: () => clearTransform(".news-highlight-chip"),
      });
    });

    return () => scope.revert();
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedEvent(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedEvent]);

  const tickerHalf = [...dailyUpdates, ...dailyUpdates];

  return (
    <section id="news-events" className="news-section" ref={sectionRef} aria-labelledby="news-heading">
      <div className="container">
        <header className="news-masthead text-center">
          <div className="news-masthead-bar">
            <span>{t("CHOOLAI PARISH CHRONICLE", "சூளை பங்கு செய்தி இதழ்")}</span>
            <span className="news-masthead-vol">{t("ESTD. 1830 • VOL. CXCVI", "நிறுவப்பட்டது 1830 • 196-ஆம் ஆண்டு")}</span>
            <span>{t("PARISH ANNOUNCEMENTS", "பங்கு அறிவிப்புகள்")}</span>
          </div>
          <h2 id="news-heading" className="news-masthead-title">
            {t("News & Upcoming Events", "செய்திகள் மற்றும் வரவிருக்கும் நிகழ்வுகள்")}
          </h2>
          <p className="news-masthead-sub">
            {t(
              "Stay informed and connected with upcoming parish celebrations, feasts, and spiritual gatherings.",
              "பங்கு பெருவிழாக்கள், கொண்டாட்டங்கள் மற்றும் ஆன்மிக நிகழ்வுகள் பற்றிய தகவல்களை அறிந்துகொள்ளுங்கள்."
            )}
          </p>
        </header>
      </div>

      {/* Full-width Border-to-Border Left-to-Right News Wire */}
      <div className="news-ticker" role="region" aria-label={t("Parish ticker updates", "பங்கு அறிவிப்புகள்")}>
        <div className="ticker-track">
          <div className="ticker-group">
            {tickerHalf.map((item, index) => (
              <span key={`a-${index}`} className="ticker-item">
                <Sparkles className="ticker-dot" size={14} aria-hidden="true" />
                <span>{lang === "en" ? item.en : item.ta}</span>
              </span>
            ))}
          </div>
          <div className="ticker-group" aria-hidden="true">
            {tickerHalf.map((item, index) => (
              <span key={`b-${index}`} className="ticker-item">
                <Sparkles className="ticker-dot" size={14} />
                <span>{lang === "en" ? item.en : item.ta}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div
          ref={gridRef}
          className={`news-grid${announcements.length === 1 ? " news-grid-single" : ""}`}
        >
          {announcements.map((item) => {
            const title = lang === "en" ? item.titleEn : item.titleTa;
            const category = lang === "en" ? item.category : item.categoryTa;
            const date = lang === "en" ? item.dateEn : item.dateTa;
            const summary = lang === "en" ? item.summaryEn : item.summaryTa;

            return (
              <article
                key={item.id}
                className={`news-card${announcements.length === 1 ? " news-card-featured" : ""}`}
              >
                <div className="news-dateline-strip">
                  <span className="news-edition-stamp">
                    <Newspaper size={14} aria-hidden="true" />
                    <span>{t("Special Feast Edition", "சிறப்புத் திருவிழா பதிப்பு")}</span>
                  </span>
                  <div className="news-date-tag">
                    <CalendarDays className="date-icon" size={15} aria-hidden="true" />
                    <span className="date-text">{date}</span>
                  </div>
                  <span className="news-category-tag">{category}</span>
                </div>

                <div className="news-broadsheet-body">
                  <div className="news-lead-column">
                    <h3 className="news-title">{title}</h3>
                    <p className={`news-summary${lang === "en" ? " news-dropcap" : ""}`}>
                      {summary}
                    </p>

                    <div className="news-card-actions">
                      <button
                        type="button"
                        className="btn btn-burgundy btn-ripple news-read-btn"
                        onClick={() => setSelectedEvent(item)}
                        aria-haspopup="dialog"
                      >
                        <span>{t("Read Full Dispatch", "முழு செய்தியைப் படிக்க")}</span>
                        <ArrowRight className="btn-arrow" size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {item.id === 1 && (
                    <aside className="news-sidebar-column" aria-label={t("Three-day feast highlights", "மூன்று நாள் திருவிழா சுருக்கம்")}>
                      <div className="news-sidebar-header">
                        <span className="news-sidebar-kicker">{t("IN THIS ISSUE", "இவ்விதழில்")}</span>
                        <span className="news-milestone-badge">196th</span>
                      </div>

                      <div className="news-highlights-column">
                        {FEAST_HIGHLIGHTS.map((hl) => (
                          <div key={hl.dayEn} className="news-highlight-chip">
                            <span className="news-chip-day">{lang === "en" ? hl.dayEn : hl.dayTa}</span>
                            <span className="news-chip-label">{lang === "en" ? hl.labelEn : hl.labelTa}</span>
                          </div>
                        ))}
                      </div>
                    </aside>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {selectedEvent && (
          <div
            className="modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="modal-box news-modal-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close dialog"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="modal-header">
                <span className="modal-category">
                  {lang === "en" ? selectedEvent.category : selectedEvent.categoryTa}
                </span>
                <span className="modal-date">
                  <CalendarDays size={15} aria-hidden="true" />
                  <span>{lang === "en" ? selectedEvent.dateEn : selectedEvent.dateTa}</span>
                </span>
              </div>

              <h3 id="modal-title" className="modal-title">
                {lang === "en" ? selectedEvent.titleEn : selectedEvent.titleTa}
              </h3>

              <div className="gold-divider" aria-hidden="true"></div>

              <div className="modal-body-content">
                {(lang === "en" ? selectedEvent.detailsEn : selectedEvent.detailsTa)
                  .split("\n\n")
                  .map((paragraph, idx) => (
                    <p key={idx} className="modal-para">
                      {paragraph}
                    </p>
                  ))}
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-navy btn-sm"
                  onClick={() => setSelectedEvent(null)}
                >
                  {t("Close", "மூடுக")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsEvents;
