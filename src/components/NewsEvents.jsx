import React, { useState, useEffect } from "react";
import { ArrowRight, CalendarDays, Sparkles, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { announcements } from "../data/announcements";
import { useScrollReveal } from "../hooks/useScrollReveal";

const dailyUpdates = [
  { en: "Next Parish Feast: Nov 27–29, 2026 • 196th Annual Feast of St. Andrew", ta: "அடுத்த பங்கு திருவிழா: நவம்பர் 27–29, 2026 • புனித அந்திரேயா 196-ஆம் ஆண்டு பெருவிழா" },
  { en: "Mass timings updated weekly for Sundays and feast days.", ta: "ஞாயிறு மற்றும் திருவிழா நாட்களுக்கு திருப்பலி நேரங்கள் வாரந்தோறும் புதுப்பிக்கப்படும்." },
  { en: "Eucharistic adoration every Friday and first Wednesday.", ta: "ஒவ்வொரு வெள்ளிக்கிழமை மற்றும் முதல் புதன்கிழமைகளில் நற்கருணை ஆராதனை." },
  { en: "Monthly car procession on the 30th • 6:30 PM.", ta: "மாதாந்திர தேர்பவனி • 30-ஆம் தேதி • மாலை 6:30." },
];

const NewsEvents = () => {
  const { lang, t } = useLang();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const sectionRef = useScrollReveal(0.08);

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

  return (
    <section id="news-events" className="news-section" ref={sectionRef} aria-labelledby="news-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("PARISH ANNOUNCEMENTS & CELEBRATIONS", "பங்கு செய்திகள் மற்றும் நிகழ்வுகள்")}
          </span>
          <h2 id="news-heading" className="section-title">
            {t("News & Upcoming Events", "செய்திகள் மற்றும் வரவிருக்கும் நிகழ்வுகள்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Stay informed and connected with upcoming parish celebrations, feasts, and spiritual gatherings.",
              "பங்கு பெருவிழாக்கள், கொண்டாட்டங்கள் மற்றும் ஆன்மிக நிகழ்வுகள் பற்றிய தகவல்களை அறிந்துகொள்ளுங்கள்."
            )}
          </p>
        </div>

        <div className="news-ticker">
          <div className="ticker-track">
            {dailyUpdates.map((item, index) => (
              <span key={`${item.en}-${index}`} className="ticker-item">
                <Sparkles className="ticker-dot" size={13} aria-hidden="true" />
                {lang === "en" ? item.en : item.ta}
              </span>
            ))}
            {dailyUpdates.map((item, index) => (
              <span key={`${item.en}-dup-${index}`} className="ticker-item" aria-hidden="true">
                <Sparkles className="ticker-dot" size={13} />
                {lang === "en" ? item.en : item.ta}
              </span>
            ))}
          </div>
        </div>

        <div className="news-grid">
          {announcements.map((item) => {
            const title = lang === "en" ? item.titleEn : item.titleTa;
            const category = lang === "en" ? item.category : item.categoryTa;
            const date = lang === "en" ? item.dateEn : item.dateTa;
            const summary = lang === "en" ? item.summaryEn : item.summaryTa;

            return (
              <article key={item.id} className="news-card card-lift news-card-reveal">
                <div className="news-banner">
                  <div className="news-date-tag">
                    <CalendarDays className="date-icon" size={15} aria-hidden="true" />
                    <span className="date-text">{date}</span>
                  </div>
                  <span className="news-category-tag">{category}</span>
                </div>

                <div className="news-content">
                  <h3 className="news-title">{title}</h3>
                  <p className="news-summary">{summary}</p>

                  <div className="news-card-actions">
                    <button
                      className="btn btn-burgundy btn-ripple btn-sm"
                      onClick={() => setSelectedEvent(item)}
                      aria-haspopup="dialog"
                    >
                      <span>{t("Read More", "மேலும் அறிய")}</span>
                      <ArrowRight className="btn-arrow" size={15} aria-hidden="true" />
                    </button>
                  </div>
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
              className="modal-box"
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
