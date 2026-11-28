import React from "react";
import { Bird, Church, Cross, Landmark, Star } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const historyImages = [
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
  "/assets/images/church-hero.png",
];

const History = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.1);

  return (
    <section id="history" className="history-section" ref={sectionRef} aria-labelledby="history-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("HERITAGE & TRADITION", "வரலாறும் பாரம்பரியமும்")}
          </span>
          <h2 id="history-heading" className="section-title">
            {t("History of St. Andrew's Church", "செயின்ட் ஆண்ட்ரூஸ் தேவாலயத்தின் வரலாறு")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "A cornerstone of faith, community, and heritage located on Kalathiappa Street in Choolai, Chennai.",
              "சென்னை சூளை, கலத்தியப்பா தெருவில் அமைந்துள்ள நம்பிக்கை, சமூக ஒற்றுமை மற்றும் பாரம்பரியத்தின் முக்கிய அடையாளம்."
            )}
          </p>
        </div>

        <div className="history-intro-card">
          <p className="lead-paragraph">
            {lang === "en" ? (
              <>
                Welcome to the official history of <strong>St. Andrew’s Church</strong>, a cornerstone of faith, community, and heritage located on Kalathiappa Street in Choolai, Chennai. Its legacy is deeply intertwined with the spiritual journey and growth of Chennai’s Catholic community across multiple generations.
              </>
            ) : (
              <>
                சென்னை சூளை, கலத்தியப்பா தெருவில் அமைந்துள்ள <strong>செயின்ட் ஆண்ட்ரூஸ் தேவாலயம்</strong>, நம்பிக்கை, சமூக ஒற்றுமை மற்றும் பாரம்பரியத்தின் முக்கிய அடையாளமாகத் திகழ்கிறது. இதன் வரலாறு சென்னை கத்தோலிக்க சமூகத்தின் வளர்ச்சியோடும், பல தலைமுறைகளின் ஆன்மிகப் பயணத்தோடும் நெருங்கிய தொடர்புடையது.
              </>
            )}
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line" aria-hidden="true"></div>

          <div className="timeline-item timeline-left">
            <div className="timeline-marker">
              <Church className="marker-icon" size={20} aria-hidden="true" />
            </div>
            <div className="timeline-media" style={{ backgroundImage: `url('${historyImages[0]}')` }} aria-hidden="true" />
            <div className="timeline-content card-lift">
              <div className="timeline-copy">
                <div className="timeline-badge">1830</div>
                <h3 className="timeline-title">
                  {t("Foundation & Early Beginnings", "நிறுவல் மற்றும் தொடக்க காலம் (1830)")}
                </h3>
                <p className="timeline-desc">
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
              </div>
            </div>
          </div>

          <div className="timeline-item timeline-right">
            <div className="timeline-marker">
              <Bird className="marker-icon" size={20} aria-hidden="true" />
            </div>
            <div className="timeline-media" style={{ backgroundImage: `url('${historyImages[1]}')` }} aria-hidden="true" />
            <div className="timeline-content card-lift">
              <div className="timeline-copy">
                <div className="timeline-badge timeline-badge-navy">
                  {t("Mother Parish", "தாய் பங்குத் தேவாலயம்")}
                </div>
                <h3 className="timeline-title">
                  {t("A Mother Parish of Chennai", "சென்னையின் தாய் பங்குத் தேவாலயம்")}
                </h3>
                <p className="timeline-desc">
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
                <ul className="daughter-parishes-grid">
                  <li>
                    <Cross className="bullet-cross" size={14} aria-hidden="true" />
                    <span>{t("The Votive Shrine (Kilpauk)", "தி வோட்டிவ் திருத்தலம் (கீழ்ப்பாக்கம்)")}</span>
                  </li>
                  <li>
                    <Cross className="bullet-cross" size={14} aria-hidden="true" />
                    <span>{t("Our Lady of Lourdes Shrine (Perambur)", "எங்கள் லூர்து அன்னை திருத்தலம் (பெரம்பூர்)")}</span>
                  </li>
                  <li>
                    <Cross className="bullet-cross" size={14} aria-hidden="true" />
                    <span>{t("St. Joseph’s Church (Vepery)", "புனித யோசேப்பு தேவாலயம் (வேப்பேரி)")}</span>
                  </li>
                  <li>
                    <Cross className="bullet-cross" size={14} aria-hidden="true" />
                    <span>{t("St. Anthony’s Church (Pudupet)", "புனித அந்தோணியார் தேவாலயம் (புதுப்பேட்டை)")}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="timeline-item timeline-left">
            <div className="timeline-marker">
              <Landmark className="marker-icon" size={20} aria-hidden="true" />
            </div>
            <div className="timeline-media" style={{ backgroundImage: `url('${historyImages[2]}')` }} aria-hidden="true" />
            <div className="timeline-content card-lift">
              <div className="timeline-copy">
                <div className="timeline-badge">1940 – 1971</div>
                <h3 className="timeline-title">
                  {t("The Present Landmark Structure", "இன்றைய வரலாற்றுச் சிறப்புமிக்க கட்டிடம்")}
                </h3>
                <p className="timeline-desc">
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
              </div>
            </div>
          </div>

          <div className="timeline-item timeline-right">
            <div className="timeline-marker">
              <Star className="marker-icon" size={20} aria-hidden="true" />
            </div>
            <div className="timeline-media" style={{ backgroundImage: `url('${historyImages[3]}')` }} aria-hidden="true" />
            <div className="timeline-content card-lift">
              <div className="timeline-copy">
                <div className="timeline-badge timeline-badge-gold">
                  {t("Present Day", "இன்று")}
                </div>
                <h3 className="timeline-title">
                  {t("Generations of Devotion & Faith", "தலைமுறைகள் கடந்த நம்பிக்கை")}
                </h3>
                <p className="timeline-desc">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
