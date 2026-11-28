import React, { useEffect, useRef } from "react";
import { ArrowRight, Cross } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";
import { HeritageFlourishDivider } from "./HistorySvgMotifs";

const HistoryClosingBanner = () => {
  const { lang, t } = useLang();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const bannerRef = useRef(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleActionClick = (e) => {
    if (!isHome) return;
    const el = document.getElementById("anbiyams");
    if (!el) return;
    e.preventDefault();
    const headerH = document.getElementById("site-header")?.offsetHeight || 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div ref={bannerRef} className="history-closing-band">
      <div className="history-wide-container history-closing-grid">
        <div className="history-closing-visual" aria-hidden="true">
          <div className="history-closing-photo-blend">
            <img
              src="/assets/images/gallery/IMG_3381.jpg"
              alt=""
              className="history-closing-photo"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="history-closing-copy">
          <div className="history-closing-cross-row" aria-hidden="true">
            <Cross size={18} strokeWidth={1.75} />
            <span>ST. ANDREW’S • CHOOLAI • 1830</span>
          </div>

          <blockquote className="history-closing-quote">
            <p className={`history-closing-quote-text${lang === "ta" ? " tamil-text" : ""}`}>
              {t(
                "“Nearly two centuries of faith, built stone by stone and prayer by prayer across generations.”",
                "“1830 முதல் தலைமுறை தலைமுறையாக செபத்தாலும் நம்பிக்கையாலும் கட்டியெழுப்பப்பட்ட புனித ஆலயம்.”"
              )}
            </p>
          </blockquote>

          <HeritageFlourishDivider className="history-closing-flourish" />

          <p className={`history-closing-sub${lang === "ta" ? " tamil-text" : ""}`}>
            {t(
              "Explore our 24 neighbourhood Anbiyams carrying forward this living heritage across Choolai today.",
              "சூளை முழுவதும் இந்த உயிரோட்டமான பாரம்பரியத்தை முன்னெடுத்துச் செல்லும் எங்கள் 24 அன்பியங்களை அறிந்துகொள்ளுங்கள்."
            )}
          </p>

          <Link
            to="/anbiyams"
            onClick={handleActionClick}
            className={`history-closing-cta${lang === "ta" ? " tamil-text" : ""}`}
          >
            <span>{t("Explore Our 24 Anbiyams", "எங்கள் 24 அன்பியங்களைக் காண்க")}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HistoryClosingBanner;
