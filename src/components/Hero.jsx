import React from "react";
import { FallingLeaves } from "falling-leaves/react";
import { ArrowRight, Cross, HeartHandshake } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const HERO_MAPLE_SHAPES = ["maple"];
const HERO_LEAF_SIZE = [16, 30];
const HERO_LEAF_SPEED = [0.55, 1.3];
const HERO_LEAF_WIND = [-0.25, 0.7];
const HERO_LEAF_SWAY = [0.45, 1.25];
const HERO_LEAF_ROTATION = [-1.2, 1.2];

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
        />
        <div className="hero-overlay"></div>
      </div>

      <FallingLeaves
        shapes={HERO_MAPLE_SHAPES}
        count={24}
        size={HERO_LEAF_SIZE}
        speed={HERO_LEAF_SPEED}
        wind={HERO_LEAF_WIND}
        sway={HERO_LEAF_SWAY}
        rotationSpeed={HERO_LEAF_ROTATION}
        opacity={0.68}
        zIndex={2}
      />

      <div className="container hero-content">
        <div className="hero-eyebrow animate-fade-in-up delay-1">
          <Cross className="eyebrow-cross" size={14} strokeWidth={2.2} aria-hidden="true" />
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
            <HeartHandshake className="btn-icon" size={18} aria-hidden="true" />
            <span>{t("Request Prayer", "செப விண்ணப்பம்")}</span>
          </button>

          <button
            className="btn btn-outline-light btn-ripple"
            onClick={() => scrollTo("history")}
          >
            <span>{t("Explore Our Parish", "எங்கள் பங்கை அறிய")}</span>
            <ArrowRight className="btn-arrow" size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
