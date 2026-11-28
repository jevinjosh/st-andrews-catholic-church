import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Cross,
  Hammer,
  HeartHandshake,
  Music,
  Pause,
  Play,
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

const Ministries = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.08);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  // Build uniform flat card list (splitting Parish Choir cleanly into English & Tamil Choirs)
  const ministryCards = useMemo(() => {
    const list = [];
    for (const min of ministries) {
      if (min.id === 7) {
        list.push({
          key: "choir-en",
          icon: "music",
          image: "/assets/images/english-choir.png",
          nameEn: "English Choir",
          nameTa: "ஆங்கில குழுமம்",
          categoryEn: "Liturgical Music",
          categoryTa: "வழிபாட்டு இசை",
          descEn: "A vibrant singing ministry for weekend English liturgies.",
          descTa: "வார இறுதியில் ஆங்கில வழிபாட்டு சேவைகளுக்கு செழுமையான பாடல் சேவை.",
          leadersEn: [
            { role: "Heads", name: "Mr. Kevin Morais & Mr. Leander Morais" },
          ],
          leadersTa: [
            { role: "தலைவர்கள்", name: "திரு. கெவின் மோரைஸ் & திரு. லியாண்டர் மோரைஸ்" },
          ],
        });
        list.push({
          key: "choir-ta",
          icon: "music",
          image: "/assets/images/tamil-choir.png",
          nameEn: "Tamil Choir",
          nameTa: "தமிழ் குழுமம்",
          categoryEn: "Liturgical Music",
          categoryTa: "வழிபாட்டு இசை",
          descEn: "Sacred hymns and devotionals for Tamil Masses and feasts.",
          descTa: "தமிழ் திருப்பலிகள் மற்றும் திருவிழாக்களுக்கான புனிதப் பாடல்கள்.",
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

  const renderCard = (card, isDuplicate = false) => {
    const name = lang === "en" ? card.nameEn : card.nameTa;
    const category = lang === "en" ? card.categoryEn : card.categoryTa;
    const desc = lang === "en" ? card.descEn : card.descTa;
    const leaders = lang === "en" ? card.leadersEn : card.leadersTa;
    const CardIcon = MINISTRY_ICONS[card.icon] || Cross;

    return (
      <article
        key={`${card.key}${isDuplicate ? "-dup" : ""}`}
        className="ministry-card"
        aria-hidden={isDuplicate || undefined}
      >
        <div
          className="showcase-card-bg"
          style={{ backgroundImage: `url('${card.image}')` }}
          aria-hidden="true"
        />
        <div className="showcase-card-blur" aria-hidden="true" />

        <button
          type="button"
          className="ministry-image-trigger"
          tabIndex={isDuplicate ? -1 : 0}
          aria-label={t(`Enlarge ${name} image`, `${name} படத்தை பெரிதாக்கு`)}
          onClick={() => setLightboxImage({ image: card.image, alt: name })}
        >
          <span className="zoom-hint-badge" aria-hidden="true">
            <ZoomIn size={15} />
          </span>
        </button>

        <div className="ministry-overlay">
          <div className="ministry-card-top">
            <div className="ministry-icon-badge" aria-hidden="true">
              <CardIcon size={18} />
            </div>
            <span className="ministry-category">{category}</span>
          </div>

          <h3 className="ministry-name">{name}</h3>
          <p className="ministry-desc">{desc}</p>

          {leaders.length > 0 && (
            <div className="ministry-leadership">
              <span className="leadership-label">
                {t("Leadership:", "பொறுப்பாளர்கள்:")}
              </span>
              <ul className="leaders-list">
                {leaders.map((ldr, idx) => (
                  <li key={idx} className="leader-item">
                    {ldr.role && <span className="leader-role">{ldr.role}:</span>}
                    <strong className="leader-name">{ldr.name}</strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    );
  };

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

        <div className="showcase-controls-row">
          <button
            type="button"
            className="showcase-pause-btn"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
          >
            {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>
              {isPaused
                ? t("Resume Scroll", "சுழற்சியைத் தொடர்")
                : t("Pause Scroll", "சுழற்சியை நிறுத்து")}
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Left-to-Right Horizontal Showcase */}
      <div className={`parish-marquee-viewport${isPaused ? " paused" : ""}`}>
        <div className="parish-marquee-track parish-marquee-track--ministries">
          {ministryCards.map((card) => renderCard(card, false))}
          {ministryCards.map((card) => renderCard(card, true))}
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
