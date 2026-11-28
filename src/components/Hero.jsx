import React from "react";
import { useLang } from "../context/LanguageContext";

const Hero = () => {
  const { t } = useLang();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerH = document.getElementById("site-header")?.offsetHeight || 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section" aria-label="Welcome">
      <div className="hero-bg-container">
        <div
          className="hero-bg-media"
          style={{
            backgroundImage: `url('/assets/images/church-hero.jpg')`,
          }}
        >
          <div className="hero-overlay"></div>
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-eyebrow animate-fade-in-up delay-1">
          <span className="eyebrow-cross">✝</span>
          <span>
            {t(
              "ARCHDIOCESE OF MADRAS-MYLAPORE • ESTD. 1830",
              "மதராஸ்-மயிலாப்பூர் உயர் மறைமாவட்டம் • நிறுவப்பட்டது 1830"
            )}
          </span>
        </div>

        <h1 className="hero-title animate-fade-in-up delay-2">
          {t("St. Andrew's Catholic Church", "சூளை புனித அந்திரேயா கத்தோலிக்க திருச்சபை")}
        </h1>

        <p className="hero-subtitle animate-fade-in-up delay-3">
          {t("Choolai, Chennai — A Mother Parish of Faith & Heritage", "சூளை, சென்னை — நம்பிக்கை மற்றும் பாரம்பரியத்தின் தாய் பங்கு")}
        </p>

        <p className="hero-description animate-fade-in-up delay-4">
          {t(
            "Welcome to our spiritual home. For nearly two centuries, St. Andrew's has been a vibrant sanctuary of prayer, fellowship, and compassionate service in the heart of Chennai.",
            "எமது ஆன்மிக இல்லத்திற்கு அன்புடன் வரவேற்கிறோம். சுமார் இரண்டு நூற்றாண்டுகளாக, புனித அந்திரேயா திருச்சபை சென்னை மாநகரின் இதயப்பகுதியில் செபம், ஐக்கியம் மற்றும் இரக்கமிகு சேவையின் புனித பீடமாகத் திகழ்கிறது."
          )}
        </p>

        <div className="hero-actions animate-fade-in-up delay-5">
          <button
            className="btn btn-burgundy-light btn-ripple"
            onClick={() => scrollTo("contact")}
          >
            <span className="btn-icon">🙏</span>
            <span>{t("Request Prayer", "செப விண்ணப்பம்")}</span>
          </button>

          <button
            className="btn btn-outline-light btn-ripple"
            onClick={() => scrollTo("history")}
          >
            <span>{t("Explore Our Parish", "எங்கள் பங்கை அறிய")}</span>
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>

      <div className="hero-bottom-curve" aria-hidden="true">
        <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
          <path
            d="M0,40 C320,95 720,10 1440,50 L1440,100 L0,100 Z"
            fill="var(--color-cream)"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
