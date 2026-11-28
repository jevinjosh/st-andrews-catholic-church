import React from "react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Clergy = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.12);

  return (
    <section id="clergy" className="clergy-section" ref={sectionRef} aria-labelledby="clergy-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("SHEPHERDS OF OUR PARISH", "எங்கள் பங்கு ஆயர்கள்")}
          </span>
          <h2 id="clergy-heading" className="section-title">
            {t("Words of Welcome & Pastoral Blessing", "மேய்ப்புப்பணி வாழ்த்துரை")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Guided by love, compassion, and pastoral dedication for the community of God.",
              "இறைமக்களின் ஆன்மிக நலனுக்காக அன்போடும் அர்ப்பணிப்போடும் வழிநடத்தும் ஆயர்கள்."
            )}
          </p>
        </div>

        <div className="clergy-grid single-clergy-layout">
          <article className="clergy-card clergy-featured clergy-left-reveal">
            <div className="clergy-image-panel">
              <div
                className="clergy-portrait"
                style={{
                  backgroundImage: `url('/assets/images/clergy/parish-priest.jpg')`,
                }}
                role="img"
                aria-label={t("Rev. Fr. Francis Xavier - Parish Priest", "அருள்தந்தை பிரான்சிஸ் சேவியர் - பங்குத்தந்தை")}
              />
              <div className="clergy-badge">
                {t("Parish Priest", "பங்குத்தந்தை")}
              </div>
            </div>

            <div className="clergy-details">
              <h3 className="clergy-name">
                {t("Rev. Fr. Francis Xavier", "அருட்தந்தை பிரான்சிஸ் சேவியர்")}
              </h3>
              <p className="clergy-role">
                {t("Parish Priest • St. Andrew's Church, Choolai", "பங்குத்தந்தை • புனித அந்திரேயா திருச்சபை, சூளை")}
              </p>

              <blockquote className="clergy-message">
                <span className="quote-mark open">“</span>
                {lang === "en" ? (
                  <p>
                    Dear Parishioners and Visitors,
                    <br />
                    It is my joy to welcome you to <strong>St. Andrew's Catholic Church, Choolai</strong>. May this parish always be a place where everyone finds faith, peace, hope, and a loving community. Let us continue to walk together with Christ, serving one another with love and compassion.
                  </p>
                ) : (
                  <p>
                    அன்பிற்கினிய இறைமக்களுக்கும், இணையதளத்தைப் பார்வையிடும் அனைவருக்கும் என் அன்பான வரவேற்பு.
                    <br />
                    <strong>சூளை புனித அந்திரேயா கத்தோலிக்க திருச்சபைக்கு</strong> உங்களை அன்புடன் வரவேற்கிறேன். நம்பிக்கை, அமைதி, அன்பு மற்றும் நற்செய்தியின் மகிழ்ச்சியை அனைவரும் இங்கு கண்டடைய இறைவன் அருள்புரிவாராக. கிறிஸ்துவில் ஒன்றிணைந்து, அன்புடனும் இரக்கத்துடனும் ஒருவருக்கொரவர் சேவை செய்வோம்.
                  </p>
                )}
                <span className="quote-mark close">”</span>
              </blockquote>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Clergy;
