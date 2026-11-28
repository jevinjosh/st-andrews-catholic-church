import React from "react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Clergy = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.12);

  return (
    <section id="clergy" className="clergy-section" ref={sectionRef} aria-labelledby="clergy-heading">
      <div className="container">
        <article className="clergy-featured clergy-left-reveal">
          <header className="clergy-header">
            <span className="eyebrow-label">
              {t("SHEPHERDS OF OUR PARISH", "எங்கள் பங்கு ஆயர்கள்")}
            </span>
            <h2 id="clergy-heading" className="section-title">
              {t("Words of Welcome & Pastoral Blessing", "மேய்ப்புப்பணி வாழ்த்துரை")}
            </h2>
            <span className="gold-divider" aria-hidden="true" />
            <p className="clergy-subtitle">
              {t(
                "Guided by love, compassion, and pastoral dedication for the community of God.",
                "இறைமக்களின் ஆன்மிக நலனுக்காக அன்போடும் அர்ப்பணிப்போடும் வழிநடத்தும் ஆயர்கள்."
              )}
            </p>
          </header>

          <figure className="clergy-image-panel">
            <img
              src="/assets/images/clergy/parish-priest.jpg"
              alt={t("Rev. Fr. Francis Xavier - Parish Priest", "அருள்தந்தை பிரான்சிஸ் சேவியர் - பங்குத்தந்தை")}
              className="clergy-portrait"
            />
            <figcaption className="clergy-image-caption">
              <span className="clergy-badge">
                {t("Parish Priest", "பங்குத்தந்தை")}
              </span>
              <h3 className="clergy-name">
                {t("Rev. Fr. Francis Xavier", "அருட்தந்தை பிரான்சிஸ் சேவியர்")}
              </h3>
              <p className="clergy-role">
                {t("St. Andrew's Church, Choolai", "புனித அந்திரேயா திருச்சபை, சூளை")}
              </p>
            </figcaption>
          </figure>

          <section className="clergy-details" aria-label={t("Parish Priest Message", "பங்குத்தந்தையின் செய்தி")}>
            {lang === "en" ? (
              <>
                <p className="clergy-message">
                  Dear Parishioners and Visitors, welcome to{" "}
                  <strong>St. Andrew's Catholic Church, Choolai</strong>. May this parish always be
                  a home of faith, peace, hope, and love as we walk together with Christ in
                  compassionate service.
                </p>
                <p className="clergy-message">
                  Rooted in faith since 1830, our mother parish thrives through the Holy Eucharist,
                  our 24 Anbiyams, parish ministries, and educational mission.
                </p>
                <p className="clergy-message">
                  Whether a lifelong parishioner or first-time visitor, join us in worship, prayer,
                  and service, under the intercession of St. Andrew the Apostle.
                </p>
              </>
            ) : (
              <>
                <p className="clergy-message">
                  அன்பிற்கினிய இறைமக்களுக்கும் வருகையாளர்களுக்கும்,{" "}
                  <strong>சூளை புனித அந்திரேயா கத்தோலிக்க திருச்சபைக்கு</strong> அன்பான வரவேற்பு.
                  இத்திருச்சபை விசுவாசம், அமைதி, நம்பிக்கை மற்றும் அன்பின் இல்லமாகத் திகழ்ந்து,
                  கிறிஸ்துவோடு இரக்கமிகு சேவையில் நாம் ஒன்றிணைந்து நடப்போமாக.
                </p>
                <p className="clergy-message">
                  1830 முதல் விசுவாசத்தில் வேரூன்றிய நமது தாய் பங்கு, நற்கருணை, 24 அன்பியங்கள்,
                  பங்கு அமைப்புகள் மற்றும் கல்விப் பணிகளால் தொடர்ந்து வளர்கிறது.
                </p>
                <p className="clergy-message">
                  பல தலைமுறைப் பங்கு மக்களும் புதிய வருகையாளர்களும் எங்களுடன் வழிபாடு, செபம்
                  மற்றும் சேவையில் இணையுமாறு அழைக்கிறோம்; புனித அந்திரேயா திருத்தூதர் நமக்காகப்
                  பரிந்துரைப்பாராக.
                </p>
              </>
            )}
          </section>
        </article>
      </div>
    </section>
  );
};

export default Clergy;
