import React from "react";
import { ArrowRight, Cross } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import togetherInChristArt from "../../assets/together-in-christ.jpg";
import { useLang } from "../../context/LanguageContext";

const ParishQuoteBanner = () => {
  const { lang, t } = useLang();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const scrollToContact = (e) => {
    if (!isHome) return;
    const el = document.getElementById("contact");
    if (!el) return;
    e.preventDefault();
    const headerH = document.getElementById("site-header")?.offsetHeight || 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="anbiyam-quote-band">
      <div className="anbiyam-wide-container anbiyam-quote-grid">
        <div className="anbiyam-quote-art-wrap" aria-hidden="true">
          <div className="anbiyam-quote-art-blend">
            <img
              src={togetherInChristArt}
              alt=""
              width={1071}
              height={800}
              className="anbiyam-quote-art-img"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        <div className="anbiyam-quote-content">
          <div className="anbiyam-quote-cross-wrap" aria-hidden="true">
            <span className="anbiyam-quote-rule" />
            <Cross size={20} strokeWidth={1.75} className="anbiyam-quote-cross" />
            <span className="anbiyam-quote-rule" />
          </div>

          <blockquote className="anbiyam-quote-block">
            <p className={`anbiyam-quote-text${lang === "ta" ? " tamil-text" : ""}`}>
              {t(
                "“Together in Christ, as one parish family”",
                "“கிறிஸ்துவில் ஒன்றிணைந்து, ஒரே பங்கு குடும்பமாக”"
              )}
            </p>
          </blockquote>

          <p className={`anbiyam-quote-caption${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              "From every lane and street in Choolai, our 24 Anbiyams unite neighbours in faith, service, and shared prayer.",
              "சூளையின் ஒவ்வொரு தெருவிலிருந்தும் எங்கள் 24 அன்பியங்கள் அண்டை வீட்டாரை நம்பிக்கை, சேவை மற்றும் செபத்தில் ஒன்றிணைக்கின்றன."
            )}
          </p>

          <Link
            to="/contact"
            onClick={scrollToContact}
            className={`anbiyam-quote-cta${lang === "ta" ? " tamil-text" : ""}`}
          >
            <span>{t("Connect With Your Parish", "பங்கு அலுவலகத்தைத் தொடர்பு கொள்ள")}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ParishQuoteBanner;
