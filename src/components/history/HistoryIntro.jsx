import React, { useEffect, useRef } from "react";
import { animate, createScope, onScroll } from "animejs";
import { Cross } from "lucide-react";
import { useLang } from "../../context/LanguageContext";
import { HeritageFlourishDivider, StainedGlassLatticeSvg } from "./HistorySvgMotifs";

const HistoryIntro = () => {
  const { lang, t } = useLang();
  const introRef = useRef(null);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const scope = createScope({ root: introRef }).add(() => {
      animate(".history-folio-reveal", {
        opacity: [0, 1],
        y: [26, 0],
        duration: 850,
        ease: "outCubic",
        autoplay: onScroll({
          target: el,
          enter: "bottom-=80 top",
          once: true,
        }),
      });
    });

    return () => scope.revert();
  }, []);

  return (
    <div ref={introRef} className="history-intro-band">
      <div className="history-wide-container">
        <div className="history-intro-layout history-folio-reveal">
          <div className="history-intro-ornament" aria-hidden="true">
            <StainedGlassLatticeSvg className="history-intro-lattice" />
            <div className="history-intro-emblem">
              <Cross size={18} strokeWidth={1.65} />
              <span>CHOOLAI • MDCCCXXX</span>
            </div>
          </div>

          <div className="history-intro-editorial">
            <span className={`history-intro-kicker${lang === "ta" ? " tamil-text" : ""}`}>
              {t("PARISH CHRONICLE", "பங்கு வரலாற்றுப் பதிவு")}
            </span>

            <p className={`history-intro-lead history-dropcap${lang === "ta" ? " tamil-text" : ""}`}>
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

            <HeritageFlourishDivider className="history-intro-flourish" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryIntro;
