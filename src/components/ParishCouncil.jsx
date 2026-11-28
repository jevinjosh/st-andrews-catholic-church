import React, { useState } from "react";
import { Award, Bird, Briefcase, ClipboardList, Cross, Pause, PenLine, Play, Users, ZoomIn } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ImageLightbox from "./ImageLightbox";

const COUNCIL_MEMBERS = [
  {
    roleEn: "President",
    roleTa: "தலைவர்",
    nameEn: "Rev. Fr. Francis Xavier",
    nameTa: "அருட்தந்தை பிரான்சிஸ் சேவியர்",
    designationEn: "Parish Priest",
    designationTa: "பங்குத்தந்தை",
    Icon: Cross,
    isPrimary: true,
    image: "/assets/images/clergy/parish-priest.jpg",
  },
  {
    roleEn: "Vice President",
    roleTa: "துணைத் தலைவர்",
    nameEn: "Mr. Arul Raj",
    nameTa: "திரு. அருள் ராஜ்",
    designationEn: "Lay Leadership",
    designationTa: "பங்கு பிரதிநிதி",
    Icon: Award,
    image: "/assets/images/arul-raj.jpe",
  },
  {
    roleEn: "Secretary",
    roleTa: "செயலாளர்",
    nameEn: "Mr. Vinod Kumar",
    nameTa: "திரு. வினோத் குமார்",
    designationEn: "Administration",
    designationTa: "நிர்வாகம்",
    Icon: ClipboardList,
    image: "/assets/images/vinod-kumar.png",
  },
  {
    roleEn: "Joint Secretary",
    roleTa: "இணைச் செயலாளர்",
    nameEn: "Mr. Prabhakar",
    nameTa: "திரு. பிரபாகர்",
    designationEn: "Administration",
    designationTa: "நிர்வாகம்",
    Icon: PenLine,
  },
  {
    roleEn: "Finance Secretary",
    roleTa: "பொருளாளர் / நிதிச் செயலாளர்",
    nameEn: "Mr. Fredrick",
    nameTa: "திரு. பிரெட்ரிக்",
    designationEn: "Finance & Accounts",
    designationTa: "நிதி & கணக்குகள்",
    Icon: Briefcase,
    image: "/assets/images/fredrick.jpe",
  },
  {
    roleEn: "Convent Representative",
    roleTa: "கன்னிமட பிரதிநிதி",
    nameEn: "Rev. Sr. Jayarani",
    nameTa: "அருட்சகோதரி ஜெயராணி",
    designationEn: "Religious Community",
    designationTa: "சன்னியாச சமூகம்",
    Icon: Bird,
  },
  {
    roleEn: "Anbia Coordinator",
    roleTa: "அன்பிய ஒருங்கிணைப்பாளர்",
    nameEn: "Ms. Hariet",
    nameTa: "செல்வி / திருமதி. ஹேரியட்",
    designationEn: "24 Anbiyams Coordination",
    designationTa: "24 அன்பியங்கள் ஒருங்கிணைப்பு",
    Icon: Users,
    image: "/assets/images/hariet.jpe",
  },
];

const ParishCouncil = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.08);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const renderMemberCard = (member, idx, isDuplicate = false) => {
    const hasCustomImage = Boolean(member.image);
    const image = member.image || "/assets/images/church-hero.png";
    const name = lang === "en" ? member.nameEn : member.nameTa;
    const MemberIcon = member.Icon;

    return (
      <article
        key={`${idx}${isDuplicate ? "-dup" : ""}`}
        className={`council-card${member.isPrimary ? " council-card--primary" : ""}`}
        aria-hidden={isDuplicate || undefined}
      >
        <div
          className="showcase-card-bg"
          style={{ backgroundImage: `url('${image}')` }}
          aria-hidden="true"
        />
        <div className="showcase-card-blur" aria-hidden="true" />

        {!hasCustomImage && (
          <span className="council-icon-circle" aria-hidden="true">
            <MemberIcon size={22} />
          </span>
        )}

        <button
          type="button"
          className="council-image-trigger"
          tabIndex={isDuplicate ? -1 : 0}
          aria-label={t(`Enlarge ${name} image`, `${name} படத்தை பெரிதாக்கு`)}
          onClick={() => setLightboxImage({ image, alt: name })}
        >
          <span className="zoom-hint-badge" aria-hidden="true">
            <ZoomIn size={15} />
          </span>
        </button>

        <div className="council-meta">
          <span className="council-role-badge">
            {lang === "en" ? member.roleEn : member.roleTa}
          </span>
          <h3 className="council-name">{name}</h3>
          <p className="council-designation">
            {lang === "en" ? member.designationEn : member.designationTa}
          </p>
        </div>
      </article>
    );
  };

  return (
    <section id="parish-council" className="council-section" ref={sectionRef} aria-labelledby="council-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("PARISH GOVERNANCE & COLLABORATION", "பங்கு நிர்வாகம் மற்றும் ஒத்துழைப்பு")}
          </span>
          <h2 id="council-heading" className="section-title">
            {t("Parish Pastoral Council", "பங்கு அருட்பணி பேரவை")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Working hand in hand with our clergy to foster the spiritual, pastoral, and temporal well-being of St. Andrew's parish.",
              "புனித அந்திரேயா பங்கின் ஆன்மிக, மேய்ப்புப்பணி மற்றும் சமூக வளர்ச்சிக்காக குருக்களோடு இணைந்து செயல்படும் அன்பிய தலைமை."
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
        <div className="parish-marquee-track parish-marquee-track--council">
          {COUNCIL_MEMBERS.map((member, idx) => renderMemberCard(member, idx, false))}
          {COUNCIL_MEMBERS.map((member, idx) => renderMemberCard(member, idx, true))}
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

export default ParishCouncil;
