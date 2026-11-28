import React, { useState } from "react";
import {
  BookOpen,
  Cross,
  Hammer,
  HeartHandshake,
  Music,
  Scale,
  Sparkles,
  Users,
  ZoomIn,
} from "lucide-react";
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

const ministryArt = [
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
];

const Ministries = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.08);
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <section id="ministries" className="ministries-section" ref={sectionRef} aria-labelledby="ministries-heading">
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

        <div className="ministries-grid">
          {ministries.map((min, index) => {
            const name = lang === "en" ? min.nameEn : min.nameTa;
            const category = lang === "en" ? min.categoryEn : min.categoryTa;
            const desc = lang === "en" ? min.descEn : min.descTa;
            const leaders = lang === "en" ? min.leadersEn : min.leadersTa;
            const image =
              min.id === 2
                ? "/assets/images/youth-ministry.jpe"
                : min.id === 4
                  ? "/assets/images/christian-workers-movement.png"
                  : ministryArt[index];

            if (min.id === 7) {
              const englishChoirImage = "/assets/images/english-choir.png";
              const tamilChoirImage = "/assets/images/tamil-choir.png";
              return (
                <div key={min.id} className="ministry-choir-pair">
                  <div
                    className="ministry-card choir-panel"
                    style={{ "--ministry-image": `url('${englishChoirImage}')` }}
                  >
                    <button
                      type="button"
                      className="ministry-image-trigger"
                      aria-label={t("Enlarge English Choir image", "ஆங்கில குழுமப் படத்தை பெரிதாக்கு")}
                      onClick={() => setLightboxImage({ image: englishChoirImage, alt: t("English Choir", "ஆங்கில குழுமம்") })}
                    >
                      <span className="zoom-hint-badge" aria-hidden="true">
                        <ZoomIn size={15} />
                      </span>
                    </button>
                    <div className="ministry-overlay">
                      <div className="ministry-card-top">
                        <div className="ministry-icon-badge" aria-hidden="true">
                          <Music size={22} />
                        </div>
                        <span className="ministry-category">{t("Liturgical Music", "வழிபாட்டு இசை")}</span>
                      </div>
                      <h3 className="ministry-name">{t("English Choir", "ஆங்கில குழுமம்")}</h3>
                      <p className="ministry-desc">{t("A vibrant singing ministry for weekend English liturgies.", "வார இறுதியில் ஆங்கில வழிபாட்டு சேவைகளுக்கு செழுமையான பாடல் சேவை.")}</p>
                      <div className="ministry-leadership choir-leadership">
                        <span className="leadership-label">{t("Heads:", "தலைவர்கள்:")}</span>
                        <ul className="leaders-list">
                          <li className="leader-item"><strong className="leader-name">{t("Mr. Kevin Morais", "திரு. கெவின் மோரைஸ்")}</strong></li>
                          <li className="leader-item"><strong className="leader-name">{t("Mr. Leander Morais", "திரு. லியாண்டர் மோரைஸ்")}</strong></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div
                    className="ministry-card choir-panel"
                    style={{ "--ministry-image": `url('${tamilChoirImage}')` }}
                  >
                    <button
                      type="button"
                      className="ministry-image-trigger"
                      aria-label={t("Enlarge Tamil Choir image", "தமிழ் குழுமப் படத்தை பெரிதாக்கு")}
                      onClick={() => setLightboxImage({ image: tamilChoirImage, alt: t("Tamil Choir", "தமிழ் குழுமம்") })}
                    >
                      <span className="zoom-hint-badge" aria-hidden="true">
                        <ZoomIn size={15} />
                      </span>
                    </button>
                    <div className="ministry-overlay">
                      <div className="ministry-card-top">
                        <div className="ministry-icon-badge" aria-hidden="true">
                          <Music size={22} />
                        </div>
                        <span className="ministry-category">{t("Liturgical Music", "வழிபாட்டு இசை")}</span>
                      </div>
                      <h3 className="ministry-name">{t("Tamil Choir", "தமிழ் குழுமம்")}</h3>
                      <p className="ministry-desc">{t("Sacred hymns and devotionals for Tamil Masses and feasts.", "தமிழ் திருப்பலிகள் மற்றும் திருவிழாக்களுக்கான புனிதப் பாடல்கள்.")}</p>
                      <div className="ministry-leadership choir-leadership">
                        <span className="leadership-label">{t("Heads:", "தலைவர்கள்:")}</span>
                        <ul className="leaders-list">
                          <li className="leader-item"><strong className="leader-name">{t("Mr. Francis", "திரு. பிரான்சிஸ்")}</strong></li>
                          <li className="leader-item"><strong className="leader-name">{t("Mr. Joseph Peter Rayan", "திரு. ஜோசப் பீட்டர் ரயன்")}</strong></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={min.id}
                className={`ministry-card stagger-fade-in-up${min.id === 8 ? " ministry-commission-card" : ""}`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  "--ministry-image": `url('${image}')`,
                }}
              >
                <button
                  type="button"
                  className="ministry-image-trigger"
                  aria-label={t(`Enlarge ${name} image`, `${name} படத்தை பெரிதாக்கு`)}
                  onClick={() => setLightboxImage({ image, alt: name })}
                >
                  <span className="zoom-hint-badge" aria-hidden="true">
                    <ZoomIn size={15} />
                  </span>
                </button>
                <div className="ministry-overlay">
                  <div className="ministry-card-top">
                    <div className="ministry-icon-badge" aria-hidden="true">
                      {(() => {
                        const MinistryIcon = MINISTRY_ICONS[min.icon] || Cross;
                        return <MinistryIcon size={22} />;
                      })()}
                    </div>
                    <span className="ministry-category">{category}</span>
                  </div>

                  <h3 className="ministry-name">{name}</h3>
                  <p className="ministry-desc">{desc}</p>

                  {leaders.length > 0 && (
                    <div className="ministry-leadership">
                      <span className="leadership-label">
                        {t("Leadership / Office Bearers:", "பொறுப்பாளர்கள்:")}
                      </span>
                      <ul className="leaders-list">
                        {leaders.map((ldr, lIndex) => (
                          <li key={lIndex} className="leader-item">
                            <span className="leader-role">{ldr.role}:</span>
                            <strong className="leader-name">{ldr.name}</strong>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
