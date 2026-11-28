import React, { useEffect, useRef } from "react";
import { animate, createScope, onScroll } from "animejs";
import { BellRing, CalendarDays, Cross, Sun } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Schedule = () => {
  const { t } = useLang();
  const sectionRef = useScrollReveal(0.1);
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
        y: (_el, index) => [56 + index * 22, 0],
        x: (_el, index, targets) => [(index - (targets.length - 1) / 2) * 44, 0],
        rotate: (_el, index) => [(index % 2 === 0 ? -1 : 1) * (4 - index * 0.6), 0],
        scale: (_el, index) => [0.88 + index * 0.02, 1],
        duration: (_el, index) => 850 + index * 130,
        delay: (_el, index) => index * 140,
        ease: "outBack(1.2)",
        autoplay: scrollTrigger(),
        onComplete: () => clearTransform(".schedule-card"),
      });

      animate(".schedule-icon", {
        rotate: (_el, index) => [index % 2 === 0 ? -35 : 35, 0],
        scale: (_el, index) => [0.6 + index * 0.06, 1],
        duration: (_el, index) => 700 + index * 90,
        delay: (_el, index) => 220 + index * 140,
        ease: "outBack(1.8)",
        autoplay: scrollTrigger(),
        onComplete: () => clearTransform(".schedule-icon"),
      });
    });

    return () => scope.revert();
  }, []);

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
          <article className="schedule-card schedule-warm-amber">
            <div className="schedule-card-header">
              <Sun className="schedule-icon" aria-hidden="true" />
              <span className="schedule-badge">{t("Weekly Worship", "வாராந்திர வழிபாடு")}</span>
              <h3 className="schedule-card-title">{t("Sunday Masses", "ஞாயிறு திருப்பலிகள்")}</h3>
            </div>
            <div className="schedule-card-body">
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
          </article>

          {/* Weekday Masses */}
          <article className="schedule-card schedule-warm-terracotta">
            <div className="schedule-card-header">
              <CalendarDays className="schedule-icon" aria-hidden="true" />
              <span className="schedule-badge badge-burgundy">{t("Daily Mass", "தினசரி திருப்பலி")}</span>
              <h3 className="schedule-card-title">{t("Weekday & Saturday Masses", "வார நாட்கள் மற்றும் சனிக்கிழமை")}</h3>
            </div>
            <div className="schedule-card-body">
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
          </article>

          {/* Eucharistic Adoration */}
          <article className="schedule-card schedule-warm-gold">
            <div className="schedule-card-header">
              <Cross className="schedule-icon" aria-hidden="true" />
              <span className="schedule-badge badge-gold">{t("Holy Adoration", "பரிசுத்த ஆராதனை")}</span>
              <h3 className="schedule-card-title">{t("Eucharistic Adoration", "நற்கருணை ஆராதனை")}</h3>
            </div>
            <div className="schedule-card-body">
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
          </article>

          {/* St. Andrew's Special Car Procession */}
          <article className="schedule-card procession-card schedule-warm-rose">
            <div className="schedule-card-header">
              <BellRing className="schedule-icon" aria-hidden="true" />
              <span className="schedule-badge badge-red">{t("Every 30th", "ஒவ்வொரு 30-ஆம் தேதியும்")}</span>
              <h3 className="schedule-card-title">{t("Monthly Car Procession", "மாதாந்திர தேர்பவனி")}</h3>
            </div>
            <div className="schedule-card-body procession-body">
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
          </article>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
