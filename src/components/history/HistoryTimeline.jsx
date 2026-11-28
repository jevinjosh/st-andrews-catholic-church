import React, { useEffect, useRef, useState } from "react";
import { animate, createScope, onScroll, stagger, svg } from "animejs";
import { Cross, Maximize2 } from "lucide-react";
import parishArchivePhoto from "../../assets/history/parish-congregation-archive.jpg";
import { useLang } from "../../context/LanguageContext";
import ImageLightbox from "../ImageLightbox";
import { ChurchArchitectureSvg, StainedGlassLatticeSvg } from "./HistorySvgMotifs";

const CHAPTERS = [
  { id: "chapter-1830", num: "01", en: "1830 · Foundation", ta: "1830 · தொடக்கம்" },
  { id: "chapter-mother-parish", num: "02", en: "Mother Parish", ta: "தாய் பங்கு" },
  { id: "chapter-sanctuary", num: "03", en: "1940–1971 · Sanctuary", ta: "1940–1971 · ஆலயம்" },
  { id: "chapter-present-day", num: "04", en: "Present Day", ta: "இன்று" },
];

const DAUGHTER_PARISHES = [
  {
    id: "kilpauk",
    en: "The Votive Shrine (Kilpauk)",
    ta: "தி வோட்டிவ் திருத்தலம் (கீழ்ப்பாக்கம்)",
    areaEn: "Kilpauk, Chennai",
    areaTa: "கீழ்ப்பாக்கம், சென்னை",
  },
  {
    id: "perambur",
    en: "Our Lady of Lourdes Shrine (Perambur)",
    ta: "எங்கள் லூர்து அன்னை திருத்தலம் (பெரம்பூர்)",
    areaEn: "Perambur, Chennai",
    areaTa: "பெரம்பூர், சென்னை",
  },
  {
    id: "vepery",
    en: "St. Joseph’s Church (Vepery)",
    ta: "புனித யோசேப்பு தேவாலயம் (வேப்பேரி)",
    areaEn: "Vepery, Chennai",
    areaTa: "வேப்பேரி, சென்னை",
  },
  {
    id: "pudupet",
    en: "St. Anthony’s Church (Pudupet)",
    ta: "புனித அந்தோணியார் தேவாலயம் (புதுப்பேட்டை)",
    areaEn: "Pudupet, Chennai",
    areaTa: "புதுப்பேட்டை, சென்னை",
  },
];

const PARISH_MOMENTS = [
  {
    src: "/assets/images/gallery/IMG_3382.jpg",
    titleEn: "Sanctuary and Nave",
    titleTa: "புனித இடம் மற்றும் நடை",
  },
  {
    src: "/assets/images/gallery/IMG_3386.jpg",
    titleEn: "St. Andrew with the Cross",
    titleTa: "சிலுவையுடன் புனித அந்திரேயா",
  },
  {
    src: "/assets/images/gallery/IMG_3384.jpg",
    titleEn: "Our Lady's Shrine",
    titleTa: "அன்னை மரியா திருத்தலம்",
  },
];

const HistoryTimeline = () => {
  const { lang, t } = useLang();
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const chapterTabsRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState("chapter-1830");
  const [selectedDaughter, setSelectedDaughter] = useState("kilpauk");
  const [lightboxImage, setLightboxImage] = useState(null);

  // Track active chapter & overall scroll progress across the chronicle
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const chapterElements = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { threshold: 0.35, rootMargin: "-15% 0px -35% 0px" }
    );

    chapterElements.forEach((el) => observer.observe(el));

    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      const rect = container.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight * 0.45, 1);
      const passed = window.innerHeight * 0.45 - rect.top;
      const ratio = Math.max(0, Math.min(1, passed / total));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Anime.js scroll-linked & scroll-triggered animations across all 4 chapters
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const scope = createScope({ root: rootRef }).add(() => {
      // Chapter 1: Architectural line drawing & watermark reveal
      const blueprintEl = document.getElementById("chapter-1830");
      if (blueprintEl) {
        const drawables = svg.createDrawable(".history-blueprint-svg .history-draw-path");
        animate(drawables, {
          draw: ["0 0", "0 1"],
          duration: 1500,
          delay: stagger(35),
          ease: "inOutQuad",
          autoplay: onScroll({
            target: blueprintEl,
            enter: "bottom-=90 top",
            once: true,
          }),
        });

        animate(".history-ch1-reveal", {
          opacity: [0, 1],
          y: [28, 0],
          duration: 850,
          delay: stagger(90),
          ease: "outCubic",
          autoplay: onScroll({
            target: blueprintEl,
            enter: "bottom-=80 top",
            once: true,
          }),
        });
      }

      // Chapter 2: Deep Navy Mother Parish constellation stagger
      const motherEl = document.getElementById("chapter-mother-parish");
      if (motherEl) {
        animate(".history-daughter-card", {
          opacity: [0, 1],
          y: [32, 0],
          scale: [0.96, 1],
          duration: 780,
          delay: stagger(110),
          ease: "outCubic",
          autoplay: onScroll({
            target: motherEl,
            enter: "bottom-=80 top",
            once: true,
          }),
        });
      }

      // Chapter 3: Huge Sanctuary photo scroll-linked scale parallax + narrative reveal
      const sanctuaryEl = document.getElementById("chapter-sanctuary");
      if (sanctuaryEl) {
        animate(".history-sanctuary-img", {
          scale: [1.13, 1.0],
          y: [-14, 14],
          ease: "linear",
          autoplay: onScroll({
            target: sanctuaryEl,
            enter: "bottom top",
            leave: "top bottom",
            sync: 0.35,
          }),
        });

        animate(".history-ch3-copy", {
          opacity: [0, 1],
          x: [34, 0],
          duration: 900,
          ease: "outCubic",
          autoplay: onScroll({
            target: sanctuaryEl,
            enter: "bottom-=90 top",
            once: true,
          }),
        });
      }

      // Chapter 4: Archival congregation spread parallax + moments stagger
      const presentEl = document.getElementById("chapter-present-day");
      if (presentEl) {
        animate(".history-archive-img", {
          scale: [1.1, 1.0],
          y: [-12, 12],
          ease: "linear",
          autoplay: onScroll({
            target: presentEl,
            enter: "bottom top",
            leave: "top bottom",
            sync: 0.35,
          }),
        });

        animate(".history-moment-thumb", {
          opacity: [0, 1],
          y: [22, 0],
          duration: 720,
          delay: stagger(100),
          ease: "outCubic",
          autoplay: onScroll({
            target: presentEl,
            enter: "bottom-=80 top",
            once: true,
          }),
        });
      }
    });

    return () => scope.revert();
  }, []);

  // Keep active chapter pill horizontally centered inside mobile sticky tabs without affecting page scroll
  useEffect(() => {
    const tabsEl = chapterTabsRef.current;
    if (!tabsEl || tabsEl.scrollWidth <= tabsEl.clientWidth) return;
    const activeBtn = tabsEl.querySelector(`[data-chapter-id="${activeChapter}"]`);
    if (!activeBtn) return;
    const targetLeft = activeBtn.offsetLeft - (tabsEl.clientWidth - activeBtn.offsetWidth) / 2;
    tabsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeChapter]);

  const scrollToChapter = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const headerH = document.getElementById("site-header")?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 58;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div ref={rootRef} className="history-exhibition">
      {/* Sticky Horizontal Chapter Navigation & Live Scroll Ribbon */}
      <nav
        className="history-chapter-nav"
        aria-label={t("Chronicle chapters navigation", "வரலாற்று அத்தியாய வழிசெலுத்தல்")}
      >
        <div className="history-wide-container history-chapter-nav-inner">
          <div ref={chapterTabsRef} className="history-chapter-tabs">
            {CHAPTERS.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  data-chapter-id={ch.id}
                  className={`history-chapter-tab${isActive ? " active" : ""}`}
                  onClick={() => scrollToChapter(ch.id)}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span className="history-chapter-num">{ch.num}</span>
                  <span className={lang === "ta" ? "tamil-text" : undefined}>
                    {lang === "ta" ? ch.ta : ch.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="history-chapter-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="history-chapter-progress-fill" />
        </div>
      </nav>

      {/* ========================================================
          CHAPTER 01: 1830 — FOUNDATION & EARLY BEGINNINGS
          ======================================================== */}
      <article id="chapter-1830" className="history-spread history-spread--ivory">
        <div className="history-wide-container history-ch1-grid">
          <div className="history-ch1-narrative">
            <span className="history-watermark-year" aria-hidden="true">
              1830
            </span>

            <div className="history-ch1-content">
              <span className="history-chapter-tag history-ch1-reveal">
                {t("CHAPTER 01 • 1830", "அத்தியாயம் 01 • 1830")}
              </span>
              <h3 className={`history-spread-title history-ch1-reveal${lang === "ta" ? " tamil-text" : ""}`}>
                {t("Foundation & Early Beginnings", "நிறுவல் மற்றும் தொடக்க காலம் (1830)")}
              </h3>
              <p className={`history-spread-body history-ch1-reveal${lang === "ta" ? " tamil-text" : ""}`}>
                {lang === "en" ? (
                  <>
                    Established in <strong>1830</strong> by <strong>Rev. Fr. Felix</strong>, St. Andrew’s began as a small parish serving the growing Catholic community of Choolai.
                  </>
                ) : (
                  <>
                    <strong>1830</strong>-இல் <strong>அருட்தந்தை ஃபெலிக்ஸ்</strong> அவர்களால் நிறுவப்பட்டு, சூளை பகுதியின் வளர்ந்து வரும் கத்தோலிக்க சமூகத்திற்காக ஓர் சிறிய பங்காகத் தொடங்கியது.
                  </>
                )}
              </p>

              <div className="history-fact-line history-ch1-reveal">
                <span className="history-fact-key">{t("Founder", "நிறுவனர்")}</span>
                <span className={`history-fact-val${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("Rev. Fr. Felix", "அருட்தந்தை ஃபெலிக்ஸ்")}
                </span>
              </div>
            </div>
          </div>

          <div className="history-ch1-blueprint" aria-hidden="true">
            <div className="history-blueprint-frame">
              <span className="history-blueprint-stamp">ESTD. MDCCCXXX • CHOOLAI</span>
              <ChurchArchitectureSvg className="history-blueprint-svg" />
              <span className={`history-blueprint-caption${lang === "ta" ? " tamil-text" : ""}`}>
                {t(
                  "Architectural tribute to the parish founded in 1830",
                  "1830-இல் நிறுவப்பட்ட பங்கின் கட்டிடக்கலை நினைவுச் சித்திரம்"
                )}
              </span>
            </div>
          </div>
        </div>
      </article>

      {/* ========================================================
          CHAPTER 02: MOTHER PARISH — DARK NAVY EXHIBITION BAND
          ======================================================== */}
      <article id="chapter-mother-parish" className="history-spread history-spread--navy">
        <div className="history-navy-lattice-bg" aria-hidden="true">
          <StainedGlassLatticeSvg className="history-navy-stained-svg" />
        </div>

        <div className="history-wide-container history-ch2-grid">
          <div className="history-ch2-narrative">
            <span className="history-chapter-tag history-chapter-tag--gold">
              {t("CHAPTER 02 • MOTHER PARISH", "அத்தியாயம் 02 • தாய் பங்கு")}
            </span>
            <h3 className={`history-spread-title history-spread-title--light${lang === "ta" ? " tamil-text" : ""}`}>
              {t("A Mother Parish of Chennai", "சென்னையின் தாய் பங்குத் தேவாலயம்")}
            </h3>
            <p className={`history-spread-body history-spread-body--light${lang === "ta" ? " tamil-text" : ""}`}>
              {lang === "en" ? (
                <>
                  Over time, it became a <strong>mother parish</strong>, nurturing several landmark churches across Chennai.
                </>
              ) : (
                <>
                  காலப்போக்கில், இது <strong>தாய் பங்காக</strong> மாறி, சென்னை முழுவதும் பல முக்கிய தேவாலயங்களை வளர்த்தது.
                </>
              )}
            </p>

            <div className="history-origin-seal">
              <Cross size={16} aria-hidden="true" />
              <span className={lang === "ta" ? "tamil-text" : undefined}>
                {t("St. Andrew's Parish, Choolai — Origin", "சூளை புனித அந்திரேயா பங்கு — தாய் பங்கு")}
              </span>
            </div>
          </div>

          <div className="history-ch2-parishes">
            <div className="history-daughter-cards">
              {DAUGHTER_PARISHES.map((parish, idx) => {
                const isSelected = selectedDaughter === parish.id;
                return (
                  <button
                    key={parish.id}
                    type="button"
                    className={`history-daughter-card${isSelected ? " active" : ""}`}
                    onClick={() => setSelectedDaughter(parish.id)}
                    onMouseEnter={() => setSelectedDaughter(parish.id)}
                  >
                    <div className="history-daughter-card-top">
                      <span className="history-daughter-index">0{idx + 1}</span>
                      <Cross size={14} className="history-daughter-card-cross" aria-hidden="true" />
                    </div>
                    <h4 className={`history-daughter-card-name${lang === "ta" ? " tamil-text" : ""}`}>
                      {lang === "ta" ? parish.ta : parish.en}
                    </h4>
                    <span className={`history-daughter-card-area${lang === "ta" ? " tamil-text" : ""}`}>
                      {lang === "ta" ? parish.areaTa : parish.areaEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {/* ========================================================
          CHAPTER 03: 1940–1971 — WIDE PHOTO-FIRST SANCTUARY SPREAD
          ======================================================== */}
      <article id="chapter-sanctuary" className="history-spread history-spread--ivory">
        <div className="history-wide-container history-ch3-grid">
          <figure className="history-ch3-media">
            <div className="history-big-photo-stage">
              <img
                src="/assets/images/church-hero.jpg"
                alt={t(
                  "Main sanctuary of St. Andrew's Church in Choolai",
                  "சூளை புனித அந்திரேயா தேவாலயத்தின் பிரதான பலிபீடம்"
                )}
                className="history-big-photo history-sanctuary-img"
                loading="lazy"
                decoding="async"
              />
              <button
                type="button"
                className="history-inspect-btn"
                onClick={() =>
                  setLightboxImage({
                    src: "/assets/images/church-hero.jpg",
                    alt: t(
                      "Main Sanctuary of St. Andrew's Church (1940–1971)",
                      "புனித அந்திரேயா தேவாலயத்தின் பிரதான பலிபீடம் (1940–1971)"
                    ),
                  })
                }
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span className={lang === "ta" ? "tamil-text" : undefined}>
                  {t("Inspect Sanctuary", "பெரிதாக்கிப் பார்க்க")}
                </span>
              </button>
            </div>
            <figcaption className={`history-big-photo-caption${lang === "ta" ? " tamil-text" : ""}`}>
              {t(
                "Main Sanctuary & High Altar of St. Andrew's Catholic Church, Choolai",
                "சூளை புனித அந்திரேயா கத்தோலிக்க திருச்சபையின் பிரதான பலிபீடம்"
              )}
            </figcaption>
          </figure>

          <div className="history-ch3-copy">
            <span className="history-chapter-tag">
              {t("CHAPTER 03 • 1940 – 1971", "அத்தியாயம் 03 • 1940 – 1971")}
            </span>
            <div className="history-big-era">1940 – 1971</div>
            <h3 className={`history-spread-title${lang === "ta" ? " tamil-text" : ""}`}>
              {t("The Present Landmark Structure", "இன்றைய வரலாற்றுச் சிறப்புமிக்க கட்டிடம்")}
            </h3>
            <p className={`history-spread-body${lang === "ta" ? " tamil-text" : ""}`}>
              {lang === "en" ? (
                <>
                  The present church was built under <strong>Msgr. D. Raju</strong> between <strong>1940 and 1971</strong>, replacing the earlier structure to meet the parish’s growth.
                </>
              ) : (
                <>
                  தற்போதைய தேவாலயம் <strong>மோன்சிஞோர் டி. ராஜு</strong> அவர்களின் தலைமையில் <strong>1940–1971</strong> காலத்தில் கட்டப்பட்டது.
                </>
              )}
            </p>
            <div className="history-fact-line">
              <span className="history-fact-key">{t("Builder", "கட்டுமானத் தலைமை")}</span>
              <span className={`history-fact-val${lang === "ta" ? " tamil-text" : ""}`}>
                {t("Msgr. D. Raju", "மோன்சிஞோர் டி. ராஜு")}
              </span>
            </div>
          </div>
        </div>
      </article>

      {/* ========================================================
          CHAPTER 04: PRESENT DAY — ARCHIVAL CONGREGATION & GALLERY
          ======================================================== */}
      <article id="chapter-present-day" className="history-spread history-spread--linen">
        <div className="history-wide-container history-ch4-grid">
          <div className="history-ch4-copy">
            <span className="history-chapter-tag">
              {t("CHAPTER 04 • PRESENT DAY", "அத்தியாயம் 04 • இன்று")}
            </span>
            <h3 className={`history-spread-title${lang === "ta" ? " tamil-text" : ""}`}>
              {t("Generations of Devotion & Faith", "தலைமுறைகள் கடந்த நம்பிக்கை")}
            </h3>
            <p className={`history-spread-body${lang === "ta" ? " tamil-text" : ""}`}>
              {lang === "en" ? (
                <>
                  Today it remains a living centre of faith, carrying forward the devotion, service, and family heritage of generations.
                </>
              ) : (
                <>
                  இன்று இது தலைமுறைகளின் பக்தி, சேவை மற்றும் குடும்ப பாரம்பரியத்தைத் தொடர்ந்து கொண்டுசெல்லும் உயிரோட்டமான நம்பிக்கை மையமாக உள்ளது.
                </>
              )}
            </p>

            {/* Interactive Parish Gallery Thumbnails */}
            <div className="history-moments-strip">
              <span className={`history-moments-label${lang === "ta" ? " tamil-text" : ""}`}>
                {t("Parish Life & Sacred Spaces (Click to Inspect)", "பங்கு வாழ்வு & புனித இடங்கள் (காண கிளிக் செய்க)")}
              </span>
              <div className="history-moments-row">
                {PARISH_MOMENTS.map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    className="history-moment-thumb"
                    onClick={() =>
                      setLightboxImage({
                        src: item.src,
                        alt: lang === "ta" ? item.titleTa : item.titleEn,
                      })
                    }
                    aria-label={lang === "ta" ? item.titleTa : item.titleEn}
                  >
                    <img src={item.src} alt="" loading="lazy" decoding="async" />
                    <span className={`history-moment-cap${lang === "ta" ? " tamil-text" : ""}`}>
                      {lang === "ta" ? item.titleTa : item.titleEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <figure className="history-ch4-media">
            <div className="history-big-photo-stage">
              <img
                src={parishArchivePhoto}
                alt={t(
                  "Generations of parish families gathered inside the church",
                  "தலைமுறை தலைமுறையாக தேவாலயத்தில் கூடிய பங்கு குடும்பங்கள்"
                )}
                className="history-big-photo history-archive-img"
                loading="lazy"
                decoding="async"
              />
              <button
                type="button"
                className="history-inspect-btn"
                onClick={() =>
                  setLightboxImage({
                    src: parishArchivePhoto,
                    alt: t(
                      "Generations of Parish Faithful Gathered in Prayer",
                      "தலைமுறைகளாக செபத்தில் கூடிய பங்கு மக்கள்"
                    ),
                  })
                }
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span className={lang === "ta" ? "tamil-text" : undefined}>
                  {t("Zoom Archive Photo", "புகைப்படத்தைப் பெரிதாக்கு")}
                </span>
              </button>
            </div>
            <figcaption className={`history-big-photo-caption${lang === "ta" ? " tamil-text" : ""}`}>
              {t(
                "Archival Parish Congregation — Carrying forward generations of living devotion",
                "பங்கு மக்களின் வரலாற்றுப் புகைப்படம் — தலைமுறைகள் கடந்த உயிரோட்டமான பக்தி"
              )}
            </figcaption>
          </figure>
        </div>
      </article>

      {lightboxImage && (
        <ImageLightbox
          image={lightboxImage.src}
          alt={lightboxImage.alt}
          lang={lang}
          onClose={() => setLightboxImage(null)}
        />
      )}
    </div>
  );
};

export default HistoryTimeline;
