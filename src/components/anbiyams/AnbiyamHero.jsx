import React from "react";
import churchPhoto from "../../assets/chuch photo.jpeg";
import { useLang } from "../../context/LanguageContext";
import AnbiyamStats from "./AnbiyamStats";

const AnbiyamHero = ({ totalAnbiyams, totalStreetEntries, verifiedStreetCount }) => {
  const { lang, t } = useLang();

  return (
    <header className="anbiyam-hero-band">
      <div className="anbiyam-sky-atmosphere" aria-hidden="true" />

      <div className="anbiyam-wide-container anbiyam-hero-grid">
        {/* Left: Editorial Heading, Tamil Subtitle, Gold Divider & Stats */}
        <div className="anbiyam-hero-copy">
          <span className={`anbiyam-eyebrow${lang === "ta" ? " tamil-text" : ""}`}>
            {t("OUR PARISH COMMUNITY", "அடிப்படை கிறிஸ்தவ வாழ்வுச் சமூகம்")}
          </span>

          <h2
            id="anbiyams-heading"
            className={`anbiyam-hero-title${lang === "ta" ? " tamil-text" : ""}`}
          >
            {t("Our Anbiyams", "24 அன்பியங்கள் – தெரு விவரங்கள்")}
          </h2>

          <div className="anbiyam-gold-divider" aria-hidden="true">
            <span className="anbiyam-gold-diamond" />
          </div>

          <p className={`anbiyam-hero-desc${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              "Our parish family is organized into 24 neighbourhood communities (Anbiyams) across Choolai — gathering local households in prayer, pastoral care, and Christian fellowship.",
              "எங்கள் பங்கு சமூகம் 24 அன்பியங்களாகப் பிரிக்கப்பட்டு, அண்டைப்பகுதியில் செபத்திலும் சகோதரத்துவத்திலும் ஒன்றிணைந்து வாழ்கிறது."
            )}
          </p>

          <AnbiyamStats
            totalAnbiyams={totalAnbiyams}
            totalStreetEntries={totalStreetEntries}
            verifiedStreetCount={verifiedStreetCount}
          />
        </div>

        {/* Right: Actual Church Photograph Blending Naturally into Sky & Ivory */}
        <div className="anbiyam-hero-visual" aria-hidden="true">
          <div className="anbiyam-hero-sky-glow" />
          <div className="anbiyam-hero-photo-blend">
            <img
              src={churchPhoto}
              alt=""
              className="anbiyam-hero-photo"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default AnbiyamHero;
