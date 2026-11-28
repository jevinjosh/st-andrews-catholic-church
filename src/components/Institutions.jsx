import React, { useState } from "react";
import {
  BookOpen,
  Cross,
  GraduationCap,
  Heart,
  MapPin,
  Users,
  ZoomIn,
} from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ImageLightbox from "./ImageLightbox";

const Institutions = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.08);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="institutions"
      className="institutions-section"
      ref={sectionRef}
      aria-labelledby="institutions-heading"
    >
      {/* Background Decorative Atmospheric Layers */}
      <div className="institutions-sky-backdrop" aria-hidden="true">
        <img
          src="/assets/images/institutions/sky_texture.png"
          alt=""
          className="institutions-sky-img"
          loading="lazy"
        />
      </div>

      {/* Subtle Faded Architectural Line Art Illustrations */}
      <svg
        className="institutions-arch-art institutions-arch-left"
        viewBox="0 0 260 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M130 14V44M116 28H144M130 44L92 128H168L130 44ZM92 128V320M168 128V320M62 178L92 152V320H46V194L62 178ZM198 178L168 152V320H214V194L198 178Z"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        <path
          d="M110 210C110 186 150 186 150 210V255H110V210ZM130 100C121 100 116 108 116 118V128H144V118C144 108 139 100 130 100Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      <svg
        className="institutions-arch-art institutions-arch-right"
        viewBox="0 0 280 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M140 24V52M128 38H152M48 164L140 76L232 164M64 150V316M216 150V316M98 116V316M182 116V316"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M114 236C114 208 166 208 166 236V316H114V236ZM140 128C129 128 122 138 122 150V182H158V150C158 138 151 128 140 128Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </svg>

      {/* Page-Background Decorative Sacred & Scholarly Illustrations (Never touching school photo) */}
      <img
        src="/assets/images/institutions/crucifix.png"
        alt=""
        aria-hidden="true"
        className="institutions-bg-crucifix"
        loading="eager"
      />
      <img
        src="/assets/images/institutions/books_lilies.png"
        alt=""
        aria-hidden="true"
        className="institutions-bg-books"
        loading="eager"
      />

      <div className="institutions-inner container">
        {/* Centered Editorial Section Header */}
        <header className="institutions-header">
          <div className="institutions-eyebrow-row">
            <span className="institutions-eyebrow-rule" aria-hidden="true" />
            <span className={`institutions-eyebrow-text${lang === "ta" ? " tamil-text" : ""}`}>
              {t("EDUCATION & FORMATION", "கல்வி மற்றும் நற்பண்பு உருவாக்கம்")}
            </span>
            <span className="institutions-eyebrow-rule" aria-hidden="true" />
          </div>

          <h2
            id="institutions-heading"
            className={`institutions-main-title${lang === "ta" ? " tamil-text" : ""}`}
          >
            {t("Parish Educational Institutions", "பங்கு கல்வி நிறுவனங்கள்")}
          </h2>

          {lang === "en" && (
            <p className="institutions-tamil-subtitle tamil-text">
              பங்கு கல்வி நிறுவனங்கள்
            </p>
          )}

          <div className="institutions-cross-divider" aria-hidden="true">
            <span className="institutions-cross-line" />
            <Cross size={16} strokeWidth={1.8} className="institutions-cross-icon" />
            <span className="institutions-cross-line" />
          </div>

          <p className={`institutions-lead-subtitle${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              "Nurturing intellect, character, and spiritual values for generations of students.",
              "தலைமுறை தலைமுறையாக மாணவர்களின் அறிவுத்திறன், நற்பண்புகள் மற்றும் ஆன்மிக விழுமியங்களை வளர்க்கும் கல்விச் சேவை."
            )}
          </p>
        </header>

        {/* Two-Column Editorial Composition */}
        <div className="institutions-grid">
          {/* LEFT: Tilted School Photograph, Overlapping Decorative Illustrations & ESTD Label */}
          <div className="institutions-visual-col">
            <div className="institutions-photo-stage">
              {/* Circular Golden Education Badge overlapping upper-left edge */}
              <div className="institutions-gold-badge" aria-hidden="true">
                <BookOpen size={28} strokeWidth={1.75} />
              </div>

              {/* Slightly rotated rounded white photographic frame */}
              <div className="institutions-photo-frame">
                <button
                  type="button"
                  className="institutions-photo-trigger"
                  aria-label={t(
                    "Enlarge St. Andrew's Higher Secondary School photograph",
                    "புனித அந்திரேயா மேல்நிலைப் பள்ளி படத்தை பெரிதாக்கு"
                  )}
                  onClick={() => setLightboxOpen(true)}
                >
                  <img
                    src="/assets/images/institutions/school.jpg"
                    alt={t(
                      "St. Andrew's Higher Secondary School, Choolai",
                      "புனித அந்திரேயா மேல்நிலைப் பள்ளி, சூளை"
                    )}
                    className="institutions-school-img"
                    loading="eager"
                  />
                  <span className="institutions-zoom-hint" aria-hidden="true">
                    <ZoomIn size={15} />
                  </span>
                </button>
              </div>
            </div>

            {/* Navy & Gold Established Pill */}
            <div className="institutions-estd-pill">
              <div className="institutions-estd-top">
                <span className="institutions-estd-rule" aria-hidden="true" />
                <span className="institutions-estd-year">ESTD. 1995</span>
                <span className="institutions-estd-rule" aria-hidden="true" />
              </div>
              <span className={`institutions-estd-motto${lang === "ta" ? " tamil-text" : ""}`}>
                {t("FAITH • EDUCATION • SERVICE", "நம்பிக்கை • கல்வி • சேவை")}
              </span>
            </div>
          </div>

          {/* RIGHT: Location Badge, Heading, 3 Narrative Paragraphs & 3 Value Indicators */}
          <div className="institutions-content-col">
            <div className={`institutions-location-pill${lang === "ta" ? " tamil-text" : ""}`}>
              <MapPin size={15} strokeWidth={2} className="institutions-location-icon" aria-hidden="true" />
              <span>{t("Kalathiappa Street, Choolai, Chennai", "காளத்தியப்பா தெரு, சூளை, சென்னை")}</span>
            </div>

            <h3 className={`institutions-school-title${lang === "ta" ? " tamil-text" : ""}`}>
              {t(
                "St. Andrew’s Higher Secondary School, Choolai",
                "புனித அந்திரேயா மேல்நிலைப் பள்ளி, சூளை"
              )}
            </h3>

            <div className="institutions-title-rule" aria-hidden="true" />

            {lang === "en" ? (
              <div className="institutions-story">
                <p>
                  Located on Kalathiappa Street in Choolai, Chennai,{" "}
                  <strong>St. Andrew’s Higher Secondary School</strong> is an important
                  educational institution serving the local community. Established in{" "}
                  <strong>1995</strong>, the school carries forward the tradition of
                  education and service associated with the St. Andrew&apos;s parish.
                </p>
                <p>
                  With a focus on{" "}
                  <strong>
                    academic excellence, character formation, and value-based education
                  </strong>
                  , the school seeks to nurture students into compassionate, responsible,
                  and socially conscious individuals. Over the years, it has played an
                  important role in providing quality education to generations of children
                  from Choolai and the surrounding areas.
                </p>
                <p>
                  Situated in the historic neighbourhood of{" "}
                  <strong>St. Andrew&apos;s Church</strong>, the school forms an integral
                  part of the wider parish community and its continuing mission of faith,
                  education, and service.
                </p>
              </div>
            ) : (
              <div className="institutions-story tamil-text">
                <p>
                  சென்னை சூளை, கலத்தியப்பா தெருவில் அமைந்துள்ள{" "}
                  <strong>புனித அந்திரேயா மேல்நிலைப் பள்ளி</strong>, உள்ளூர் சமூகத்திற்குப்
                  பணிபுரியும் ஒரு முக்கியமான கல்வி நிறுவனமாகும்.{" "}
                  <strong>1995 ஆம் ஆண்டில்</strong> நிறுவப்பட்ட இப்பள்ளி, புனித அந்திரேயா
                  பங்கைச் சார்ந்த கல்வி மற்றும் சேவையின் நீண்ட பாரம்பரியத்தை முன்னெடுத்துச்
                  செல்கிறது.
                </p>
                <p>
                  <strong>
                    கல்விச் சிறப்பு, நற்பண்பு உருவாக்கம் மற்றும் விழுமியங்களை அடிப்படையாகக் கொண்ட கல்வியை
                  </strong>{" "}
                  மையமாகக் கொண்டு, மாணவர்களை இரக்கமும், பொறுப்புணர்வும், சமூக உணர்வும்
                  கொண்டவர்களாக மாற்ற இப்பள்ளி பாடுபடுகிறது. பல ஆண்டுகளாக சூளை மற்றும் அதைச்
                  சுற்றியுள்ள பகுதிகளின் குழந்தைகளுக்கு தரமான கல்வியை வழங்குவதில் இது முக்கிய
                  பங்காற்றி வருகிறது.
                </p>
                <p>
                  வரலாற்றுச் சிறப்புமிக்க{" "}
                  <strong>புனித அந்திரேயா தேவாலயத்தின்</strong> அருகாமையில் அமைந்துள்ள
                  இப்பள்ளி, பங்கு சமூகத்தின் ஒரு முக்கிய அங்கமாகவும்,{" "}
                  <strong>நம்பிக்கை, கல்வி மற்றும் சேவை</strong> என்ற தொடர் இலக்கின்
                  பாலமாகவும் திகழ்கிறது.
                </p>
              </div>
            )}

            <div className="institutions-values-row">
              <div className="institutions-value-card">
                <span className="institutions-value-badge institutions-value-badge--navy" aria-hidden="true">
                  <GraduationCap size={18} strokeWidth={1.8} />
                </span>
                <span className={`institutions-value-label${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("Academic Excellence", "கல்விச் சிறப்பு")}
                </span>
              </div>

              <div className="institutions-value-card">
                <span className="institutions-value-badge institutions-value-badge--gold" aria-hidden="true">
                  <Users size={18} strokeWidth={1.8} />
                </span>
                <span className={`institutions-value-label${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("Character Formation", "நற்பண்பு உருவாக்கம்")}
                </span>
              </div>

              <div className="institutions-value-card">
                <span className="institutions-value-badge institutions-value-badge--navy" aria-hidden="true">
                  <Heart size={18} strokeWidth={1.8} />
                </span>
                <span className={`institutions-value-label${lang === "ta" ? " tamil-text" : ""}`}>
                  {t("Value-Based Education", "விழுமியக் கல்வி")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Navy-Blue Footer Wave with Thin Antique-Gold Ribbon */}
      <div className="institutions-wave-footer" aria-hidden="true">
        <svg
          className="institutions-wave-svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 C320,-4 710,82 1080,68 C1260,61 1375,44 1440,32 L1440,120 L0,120 Z"
            fill="#B49A6A"
            fillOpacity="0.65"
          />
          <path
            d="M0,62 C330,10 715,92 1085,78 C1265,71 1380,55 1440,42 L1440,120 L0,120 Z"
            fill="#192F46"
          />
        </svg>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          image="/assets/images/institutions/school.jpg"
          alt={t(
            "St. Andrew's Higher Secondary School, Choolai",
            "புனித அந்திரேயா மேல்நிலைப் பள்ளி, சூளை"
          )}
          lang={lang}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </section>
  );
};

export default Institutions;
