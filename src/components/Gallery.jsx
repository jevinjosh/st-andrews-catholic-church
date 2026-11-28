import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { animate, createScope, onScroll } from "animejs";
import { Bird, ChevronLeft, ChevronRight, Church, Landmark, Sparkles, X, ZoomIn } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { galleryData } from "../data/gallery";
import { useScrollReveal } from "../hooks/useScrollReveal";

const CATEGORIES = [
  { id: "interiors", en: "Interiors", ta: "உட்புறம்", Icon: Landmark },
  { id: "exteriors", en: "Exteriors", ta: "வெளிப்புறம்", Icon: Church },
  { id: "events", en: "Events & Feast", ta: "நிகழ்வுகள் & திருவிழா", Icon: Sparkles },
  { id: "convent", en: "Convent", ta: "கன்னியர் மடம்", Icon: Bird },
];

const Gallery = () => {
  const { lang, t } = useLang();
  const [activeCategory, setActiveCategory] = useState("interiors");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const sectionRef = useScrollReveal(0.08);
  const wallRef = useRef(null);
  const hasMountedRef = useRef(false);

  const currentItems = galleryData[activeCategory] || [];

  const runSplashAnimation = useCallback((isTabSwitch = false) => {
    const wall = wallRef.current;
    if (!wall) return null;

    const cards = Array.from(wall.querySelectorAll(".gallery-card"));
    if (cards.length === 0) return null;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return null;

    return animate(cards, {
      opacity: [0, 1],
      y: (_el, index) => [isTabSwitch ? 28 + (index % 3) * 14 : 44 + (index % 3) * 18, 0],
      x: (_el, index) => [(index % 2 === 0 ? -1 : 1) * (18 + (index % 3) * 10), 0],
      rotate: (_el, index) => [(index % 2 === 0 ? -1 : 1) * (2.5 + (index % 3) * 0.8), 0],
      scale: (_el, index) => [0.86 + (index % 2) * 0.03, 1],
      duration: (_el, index) => (isTabSwitch ? 520 : 680) + index * 55,
      delay: (_el, index) => index * (isTabSwitch ? 65 : 85),
      ease: "outBack(1.3)",
      onComplete: () => {
        cards.forEach((card) => {
          card.style.removeProperty("transform");
          card.style.removeProperty("opacity");
        });
      },
    });
  }, []);

  // Scroll-triggered splash entrance on initial mount
  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const scope = createScope({ root: wallRef }).add(() => {
      const cards = wall.querySelectorAll(".gallery-card");
      if (cards.length === 0) return;

      animate(cards, {
        opacity: [0, 1],
        y: (_el, index) => [44 + (index % 3) * 18, 0],
        x: (_el, index) => [(index % 2 === 0 ? -1 : 1) * (20 + (index % 3) * 10), 0],
        rotate: (_el, index) => [(index % 2 === 0 ? -1 : 1) * (2.8 + (index % 3) * 0.8), 0],
        scale: (_el, index) => [0.85 + (index % 2) * 0.03, 1],
        duration: (_el, index) => 680 + index * 60,
        delay: (_el, index) => index * 85,
        ease: "outBack(1.3)",
        autoplay: onScroll({
          target: wall,
          enter: "bottom-=60 top",
          leave: "top bottom",
          sync: "restart complete restart reset",
          repeat: true,
        }),
        onComplete: () => {
          cards.forEach((card) => {
            card.style.removeProperty("transform");
            card.style.removeProperty("opacity");
          });
        },
      });
    });

    return () => scope.revert();
  }, []);

  // Splash animation when switching museum wing tabs
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const anim = runSplashAnimation(true);
    return () => anim?.pause();
  }, [activeCategory, runSplashAnimation]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev + 1) % currentItems.length);
  }, [lightboxIndex, currentItems.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev - 1 + currentItems.length) % currentItems.length);
  }, [lightboxIndex, currentItems.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  // Lock scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? currentItems[lightboxIndex] : null;
  const activeWing = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section id="gallery" className="gallery-section" ref={sectionRef} aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("SACRED MUSEUM & HERITAGE ARCHIVE", "புனித அருங்காட்சியகம் & பாரம்பரியத் தொகுப்பு")}
          </span>
          <h2 id="gallery-heading" className="section-title">
            {t("Parish Photo Gallery", "புகைப்பட அருங்காட்சியகம்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Walk through our curated exhibition of sacred architecture, parish traditions, and cherished community memories.",
              "புனித அந்திரேயா தேவாலயத்தின் புனித கட்டிடக்கலை, திருவிழாக்கள் மற்றும் பங்கு வாழ்வின் அழகிய காட்சிகளைக் காண்க."
            )}
          </p>
        </div>

        {/* Museum Wing Tabs */}
        <div className="gallery-tabs" role="tablist">
          {CATEGORIES.map((cat) => {
            const TabIcon = cat.Icon;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`gallery-tab-btn${activeCategory === cat.id ? " active" : ""}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
              >
                <span className="tab-icon" aria-hidden="true">
                  <TabIcon size={16} />
                </span>
                <span>{lang === "en" ? cat.en : cat.ta}</span>
                <span className="tab-count">
                  ({galleryData[cat.id]?.length || 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Splashed Museum Salon Wall */}
        <div
          ref={wallRef}
          className={`gallery-grid gallery-salon-wall gallery-count-${currentItems.length}`}
          role="tabpanel"
          aria-label={activeWing ? (lang === "en" ? activeWing.en : activeWing.ta) : "Gallery"}
        >
          {currentItems.map((item, index) => {
            const caption = lang === "en" ? item.captionEn : item.captionTa;
            const exhibitNum = String(index + 1).padStart(2, "0");

            return (
              <button
                key={item.id}
                type="button"
                className={`gallery-card gallery-exhibit-frame gallery-slot-${index % 6}`}
                onClick={() => openLightbox(index)}
                aria-label={t(`Inspect Exhibit ${exhibitNum}: ${caption}`, `காட்சி ${exhibitNum}: ${caption}`)}
              >
                <div className="gallery-spotlight" aria-hidden="true" />
                <div className="gallery-matboard">
                  <div
                    className={`gallery-image-box placeholder-gallery${item.fit === "contain" ? " gallery-image-contain" : ""}`}
                    style={{
                      backgroundImage: `url('/${item.src}')`,
                      backgroundSize: item.fit || "cover",
                      backgroundRepeat: item.fit === "contain" ? "no-repeat" : undefined,
                    }}
                  >
                    <div className="gallery-overlay">
                      <ZoomIn className="gallery-zoom-icon" size={26} aria-hidden="true" />
                      <span className="gallery-inspect-label">
                        {t("Inspect Exhibit", "அருகில் காண்க")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="gallery-plaque">
                  <span className="gallery-plaque-no">
                    {t(`EXHIBIT ${exhibitNum}`, `காட்சி ${exhibitNum}`)}
                  </span>
                  <span className="gallery-caption">{caption}</span>
                </div>
              </button>
            );
          })}
        </div>

        {currentItems.length === 0 && (
          <div className="gallery-empty-state">
            <span className="gallery-empty-plaque">
              {t("EXHIBITION COMING SOON", "விரைவில் காட்சிப்படுத்தப்படும்")}
            </span>
            <p>
              {activeCategory === "events"
                ? t(
                    "Event and feast photographs are being curated for this wing and will be added soon.",
                    "நிகழ்வுகள் மற்றும் திருவிழா புகைப்படங்கள் விரைவில் சேர்க்கப்படும்."
                  )
                : t(
                    "Photographs for this wing will be added soon.",
                    "இந்தப் பிரிவுக்கான புகைப்படங்கள் விரைவில் சேர்க்கப்படும்."
                  )}
            </p>
          </div>
        )}

        {/* Museum Lightbox Viewer */}
        {lightboxIndex !== null &&
          activeItem &&
          createPortal(
          <div
            className="lightbox-overlay lightbox-fade"
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            onClick={closeLightbox}
          >
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="lightbox-close-btn"
                onClick={closeLightbox}
                aria-label="Close Lightbox"
              >
                <X size={24} aria-hidden="true" />
              </button>

              <button
                className="lightbox-nav-btn prev-btn"
                onClick={showPrev}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>

              <button
                className="lightbox-nav-btn next-btn"
                onClick={showNext}
                aria-label="Next image"
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>

              <div
                className={`lightbox-image-box${activeItem.fit === "contain" ? " lightbox-image-portrait" : ""}`}
                style={{
                  backgroundImage: `url('/${activeItem.src}')`,
                  backgroundSize: activeItem.fit || "cover",
                  backgroundRepeat: itemFit(activeItem),
                }}
                role="img"
                aria-label={lang === "en" ? activeItem.altEn : activeItem.altTa}
              />

              <div className="lightbox-footer">
                <span className="lightbox-caption-text">
                  {lang === "en" ? activeItem.captionEn : activeItem.captionTa}
                </span>
                <span className="lightbox-counter">
                  {lightboxIndex + 1} / {currentItems.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
};

function itemFit(item) {
  return item?.fit === "contain" ? "no-repeat" : undefined;
}

export default Gallery;
