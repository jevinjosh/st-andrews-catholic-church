import React from "react";
import { GraduationCap, MapPin, Scale, Sprout } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Institutions = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.1);

  return (
    <section id="institutions" className="institutions-section" ref={sectionRef} aria-labelledby="institutions-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("EDUCATION & FORMATION", "கல்வி மற்றும் நற்பண்பு உருவாக்கம்")}
          </span>
          <h2 id="institutions-heading" className="section-title">
            {t("Parish Educational Institutions", "பங்கு கல்வி நிறுவனங்கள்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Nurturing intellect, character, and spiritual values for generations of students.",
              "தலைமுறை தலைமுறையாக மாணவர்களின் அறிவுத்திறன், நற்பண்புகள் மற்றும் ஆன்மிக விழுமியங்களை வளர்க்கும் கல்விச் சேவை."
            )}
          </p>
        </div>

        <div className="institution-card card-lift">
          <div className="institution-image-side">
            <div
              className="institution-photo placeholder-school"
              style={{
                backgroundImage: `url('/assets/images/institutions/school.jpg')`,
              }}
              role="img"
              aria-label="St. Andrew's Higher Secondary School, Choolai"
            >
              <div className="school-overlay-badge">
                <span className="school-est-year">ESTD. 1995</span>
                <span className="school-motto">
                  {t("Faith • Education • Service", "நம்பிக்கை • கல்வி • சேவை")}
                </span>
              </div>
            </div>
          </div>

          <div className="institution-content-side">
            <div className="institution-eyebrow">
              <MapPin size={15} aria-hidden="true" />
              <span>{t("Kalathiappa Street, Choolai, Chennai", "காளத்தியப்பா தெரு, சூளை, சென்னை")}</span>
            </div>
            <h3 className="institution-title">
              {t(
                "St. Andrew’s Higher Secondary School, Choolai",
                "புனித அந்திரேயா மேல்நிலைப் பள்ளி, சூளை"
              )}
            </h3>

            {lang === "en" ? (
              <div className="institution-narrative">
                <p>
                  Located on Kalathiappa Street in Choolai, Chennai, <strong>St. Andrew’s Higher Secondary School</strong> is an important educational institution serving the local community. Established in <strong>1995</strong>, the school carries forward the tradition of education and service associated with the St. Andrew’s parish.
                </p>
                <p>
                  With a focus on <strong>academic excellence, character formation, and value-based education</strong>, the school seeks to nurture students into compassionate, responsible, and socially conscious individuals. Over the years, it has played an important role in providing quality education to generations of children from Choolai and the surrounding areas.
                </p>
                <p>
                  Situated in the historic neighbourhood of <strong>St. Andrew’s Church</strong>, the school forms an integral part of the wider parish community and its continuing mission of <strong>faith, education, and service</strong>.
                </p>
              </div>
            ) : (
              <div className="institution-narrative">
                <p>
                  சென்னை சூளை, கலத்தியப்பா தெருவில் அமைந்துள்ள <strong>புனித அந்திரேயா மேல்நிலைப் பள்ளி</strong>, உள்ளூர் சமூகத்திற்குப் பணிபுரியும் ஒரு முக்கியமான கல்வி நிறுவனமாகும். <strong>1995 ஆம் ஆண்டில்</strong> நிறுவப்பட்ட இப்பள்ளி, புனித அந்திரேயா பங்கைச் சார்ந்த கல்வி மற்றும் சேவையின் நீண்ட பாரம்பரியத்தை முன்னெடுத்துச் செல்கிறது.
                </p>
                <p>
                  <strong>கல்விச் சிறப்பு, நற்பண்பு உருவாக்கம் மற்றும் விழுமியங்களை அடிப்படையாகக் கொண்ட கல்வியை</strong> மையமாகக் கொண்டு, மாணவர்களை இரக்கமும், பொறுப்புணர்வும், சமூக உணர்வும் கொண்டவர்களாக மாற்ற இப்பள்ளி பாடுபடுகிறது. பல ஆண்டுகளாக சூளை மற்றும் அதைச் சுற்றியுள்ள பகுதிகளின் குழந்தைகளுக்கு தரமான கல்வியை வழங்குவதில் இது முக்கிய பங்காற்றி வருகிறது.
                </p>
                <p>
                  வரலாற்றுச் சிறப்புமிக்க <strong>செயின்ட் ஆண்ட்ரூஸ் தேவாலயத்தின்</strong> அருகாமையில் அமைந்துள்ள இப்பள்ளி, பங்கு சமூகத்தின் ஒரு முக்கிய அங்கமாகவும், <strong>நம்பிக்கை, கல்வி மற்றும் சேவை</strong> என்ற தொடர் இலக்கின் பாலமாகவும் திகழ்கிறது.
                </p>
              </div>
            )}

            <div className="institution-features">
              <div className="feat-chip">
                <GraduationCap className="feat-icon" size={16} aria-hidden="true" />
                <span>{t("Academic Excellence", "கல்விச் சிறப்பு")}</span>
              </div>
              <div className="feat-chip">
                <Sprout className="feat-icon" size={16} aria-hidden="true" />
                <span>{t("Character Formation", "நற்பண்பு உருவாக்கம்")}</span>
              </div>
              <div className="feat-chip">
                <Scale className="feat-icon" size={16} aria-hidden="true" />
                <span>{t("Value-Based Education", "விழுமியக் கல்வி")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Institutions;
