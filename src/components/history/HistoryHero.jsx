import React, { useEffect, useRef } from "react";
import { animate, createScope, onScroll, stagger, svg } from "animejs";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import churchPhoto from "../../assets/chuch photo.jpeg";
import { useLang } from "../../context/LanguageContext";
import { ChurchArchitectureSvg } from "./HistorySvgMotifs";

const CHAPTER_PILLS = [
  { id: "chapter-1830", yearEn: "1830", yearTa: "1830", labelEn: "Foundation", labelTa: "தொடக்கம்" },
  { id: "chapter-mother-parish", yearEn: "02", yearTa: "02", labelEn: "Mother Parish", labelTa: "தாய் பங்கு" },
  { id: "chapter-sanctuary", yearEn: "1940–71", yearTa: "1940–71", labelEn: "Present Church", labelTa: "தற்போதைய ஆலயம்" },
  { id: "chapter-present-day", yearEn: "Today", yearTa: "இன்று", labelEn: "Generations", labelTa: "தலைமுறைகள்" },
];

const HistoryHero = ({ isLandingPreview = false }) => {
  const { lang, t } = useLang();
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const scope = createScope({ root: heroRef }).add(() => {
      // Staggered entrance for masthead elements
      animate(".history-stage-reveal", {
        opacity: [0, 1],
        y: [28, 0],
        duration: 850,
        delay: stagger(95, { start: 80 }),
        ease: "outCubic",
      });

      // Animate SVG church line drawing
      const drawables = svg.createDrawable(".history-hero-arch-bg .history-draw-path");
      animate(drawables, {
        draw: ["0 0", "0 1"],
        duration: 1800,
        delay: stagger(45, { start: 120 }),
        ease: "inOutQuad",
      });

      // Gentle entrance for the large church photograph
      animate(".history-stage-photo-wrap", {
        opacity: [0, 1],
        y: [36, 0],
        duration: 1050,
        delay: 220,
        ease: "outCubic",
      });

      // Scroll-linked parallax for church facade & architectural blueprint
      animate(".history-stage-photo", {
        scale: [1.08, 1.2],
        y: [0, 34],
        ease: "linear",
        autoplay: onScroll({
          target: el,
          enter: "top top",
          leave: "bottom top",
          sync: 0.35,
        }),
      });

      animate(".history-hero-arch-bg", {
        y: [0, -28],
        opacity: [0.34, 0.14],
        ease: "linear",
        autoplay: onScroll({
          target: el,
          enter: "top top",
          leave: "bottom top",
          sync: 0.35,
        }),
      });
    });

    return () => scope.revert();
  }, []);

  const jumpToChapter = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const headerH = document.getElementById("site-header")?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 58;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <header ref={heroRef} className="history-stage-hero">
      <div className="history-stage-backdrop" aria-hidden="true" />

      {/* Architectural SVG Line Art Behind Monumental Exhibition Stage */}
      <div className="history-stage-arch-layer" aria-hidden="true">
        <ChurchArchitectureSvg className="history-hero-arch-bg" />
      </div>

      <div className="history-wide-container history-stage-inner">
        {/* Top Centered Exhibition Masthead */}
        <div className="history-stage-masthead">
          <span className={`history-stage-eyebrow history-stage-reveal${lang === "ta" ? " tamil-text" : ""}`}>
            {t("HERITAGE & TRADITION • ESTD. 1830", "வரலாறும் பாரம்பரியமும் • நிறுவப்பட்டது 1830")}
          </span>

          <h2
            id="history-heading"
            className={`history-stage-title history-stage-reveal${lang === "ta" ? " tamil-text" : ""}`}
          >
            {t("History of St. Andrew's Church", "செயின்ட் ஆண்ட்ரூஸ் தேவாலயத்தின் வரலாறு")}
          </h2>

          <p className={`history-stage-subtitle history-stage-reveal${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              "A cornerstone of faith, community, and heritage located on Kalathiappa Street in Choolai, Chennai.",
              "சென்னை சூளை, கலத்தியப்பா தெருவில் அமைந்துள்ள நம்பிக்கை, சமூக ஒற்றுமை மற்றும் பாரம்பரியத்தின் முக்கிய அடையாளம்."
            )}
          </p>

          {/* Landing Page: View More redirect to /history; Full History Page: Era Jump Pills */}
          {isLandingPreview ? (
            <div className="history-stage-actions history-stage-reveal">
              <Link
                to="/history"
                className={`history-view-more-btn${lang === "ta" ? " tamil-text" : ""}`}
              >
                <span>{t("View More", "மேலும் காண்க")}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <nav
              className="history-stage-jumpbar history-stage-reveal"
              aria-label={t("History chapters", "வரலாற்று அத்தியாயங்கள்")}
            >
              {CHAPTER_PILLS.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  className="history-jump-pill"
                  onClick={() => jumpToChapter(pill.id)}
                >
                  <span className="history-jump-year">{lang === "ta" ? pill.yearTa : pill.yearEn}</span>
                  <span className={`history-jump-label${lang === "ta" ? " tamil-text" : ""}`}>
                    {lang === "ta" ? pill.labelTa : pill.labelEn}
                  </span>
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* Wide Monumental Church Showcase Emerging Into Warm Ivory Horizon */}
        <div className="history-stage-photo-wrap">
          <div className="history-stage-callout history-stage-callout--left" aria-hidden="true">
            <span className="history-callout-code">ESTD. 1830</span>
            <span className="history-callout-line" />
            <span className="history-callout-note">
              {t("Kalathiappa Street, Choolai", "காளத்தியப்பா தெரு, சூளை")}
            </span>
          </div>

          <div className="history-stage-photo-mask">
            <img
              src={churchPhoto}
              alt={t(
                "St. Andrew's Catholic Church in Choolai, Chennai",
                "சூளை புனித அந்திரேயா கத்தோலிக்க திருச்சபை, சென்னை"
              )}
              className="history-stage-photo"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="history-stage-callout history-stage-callout--right" aria-hidden="true">
            <span className="history-callout-code">1940 – 1971</span>
            <span className="history-callout-line" />
            <span className="history-callout-note">
              {t("Present Parish Sanctuary", "தற்போதைய பங்கு ஆலயம்")}
            </span>
          </div>
        </div>
      </div>

      {/* Curved Horizon Transition From Deep Navy Stage Into Warm Ivory Archive */}
      <div className="history-stage-horizon" aria-hidden="true">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="history-stage-horizon-svg">
          <path
            d="M0,44 C360,94 1080,94 1440,44 L1440,96 L0,96 Z"
            fill="#B49A6A"
            fillOpacity="0.32"
          />
          <path
            d="M0,58 C420,96 1020,96 1440,58 L1440,96 L0,96 Z"
            fill={isLandingPreview ? "#FFFFFF" : "#F8F7F3"}
          />
        </svg>
      </div>
    </header>
  );
};

export default HistoryHero;
