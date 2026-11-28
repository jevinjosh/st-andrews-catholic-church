import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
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

  const currentItems = galleryData[activeCategory] || [];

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

  return (
    <section id="gallery" className="gallery-section" ref={sectionRef} aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("SACRED SPACES & MEMORIES", "புனித இடங்களும் நினைவுகளும்")}
          </span>
          <h2 id="gallery-heading" className="section-title">
            {t("Photo Gallery", "புகைப்படத் தொகுப்பு")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Glimpses of sacred architecture, celebratory feasts, and parish life at St. Andrew's Church.",
              "புனித அந்திரேயா தேவாலயத்தின் புனித கட்டிடக்கலை, திருவிழாக்கள் மற்றும் பங்கு வாழ்வின் அழகிய காட்சிகள்."
            )}
          </p>
        </div>

        {/* Category Tabs */}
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

        {/* Gallery Grid */}
        <div
          className="gallery-grid"
          role="tabpanel"
          aria-label={
            CATEGORIES.find((c) => c.id === activeCategory)?.[lang === "en" ? "en" : "ta"] ||
            "Gallery"
          }
        >
          {currentItems.map((item, index) => {
            const caption = lang === "en" ? item.captionEn : item.captionTa;

            return (
              <button
                key={item.id}
                type="button"
                className="gallery-card image-zoom card-lift gallery-reveal"
                style={{
                  animationDelay: `${index * 0.08}s`,
                  aspectRatio: item.fit === "contain" ? "768 / 1042" : undefined,
                }}
                onClick={() => openLightbox(index)}
                aria-label={t(`View ${caption}`, `${caption} காண்க`)}
              >
                <div
                  className={`gallery-image-box placeholder-gallery${item.fit === "contain" ? " gallery-image-contain" : ""}`}
                  style={{
                    backgroundImage: `url('/${item.src}')`,
                    backgroundSize: item.fit || "cover",
                    backgroundRepeat: item.fit === "contain" ? "no-repeat" : undefined,
                  }}
                >
                  <div className="gallery-overlay">
                    <ZoomIn className="gallery-zoom-icon" size={28} aria-hidden="true" />
                    <span className="gallery-caption">{caption}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        {currentItems.length === 0 && (
          <p className="gallery-empty-state">
            {activeCategory === "events"
              ? t(
                  "Event and feast photos will be added soon.",
                  "நிகழ்வுகள் மற்றும் திருவிழா புகைப்படங்கள் விரைவில் சேர்க்கப்படும்."
                )
              : t(
                  "Photos for this category will be added soon.",
                  "இந்தப் பிரிவுக்கான புகைப்படங்கள் விரைவில் சேர்க்கப்படும்."
                )}
          </p>
        )}

        {/* Lightbox Modal */}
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
                  backgroundRepeat: activeItem.fit === "contain" ? "no-repeat" : undefined,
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

export default Gallery;
