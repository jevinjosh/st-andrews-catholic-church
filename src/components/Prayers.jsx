import React from "react";
import { Cross } from "lucide-react";
import { FallingLeaves } from "falling-leaves/react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const MAPLE_SHAPES = ["maple"];
const LEAF_SIZE = [16, 30];
const LEAF_SPEED = [0.5, 1.2];
const LEAF_WIND = [-0.25, 0.65];
const LEAF_SWAY = [0.4, 1.2];
const LEAF_ROTATION = [-1.2, 1.2];

const Prayers = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.1);

  return (
    <section id="prayers" className="prayers-section" ref={sectionRef} aria-labelledby="prayers-heading">
      <FallingLeaves
        shapes={MAPLE_SHAPES}
        count={28}
        size={LEAF_SIZE}
        speed={LEAF_SPEED}
        wind={LEAF_WIND}
        sway={LEAF_SWAY}
        rotationSpeed={LEAF_ROTATION}
        opacity={0.6}
        zIndex={2}
      />
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("INTERCESSION OF OUR PATRON", "பாதுகாவலரின் பரிந்துரை")}
          </span>
          <h2 id="prayers-heading" className="section-title">
            {t("Prayer to St. Andrew the Apostle", "புனித அந்திரேயா திருத்தூதரிடம் வேண்டுதல்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "Join our parish in lifting our hearts and prayers through the powerful intercession of St. Andrew.",
              "புனித அந்திரேயா திருத்தூதரின் வல்லமைமிக்க பரிந்துரையை நாடி எங்கள் பங்கு சமூகத்தோடு இணைந்து செபிப்போம்."
            )}
          </p>
        </div>

        <div className="prayer-card card-lift prayer-reveal">
          <div className="prayer-backdrop" aria-hidden="true" />
          <Cross className="prayer-cross-icon" size={38} strokeWidth={1.75} aria-hidden="true" />

          <div className="prayer-body">
            {lang === "en" ? (
              <div className="prayer-content-en">
                <p className="prayer-opening">Glorious St. Andrew, Apostle of Christ,</p>
                <p>
                  You were among the first to recognize Jesus as the Messiah and to follow Him. You joyfully brought others to Christ and devoted your life to proclaiming His Gospel.
                </p>
                <p>
                  Obtain for us, through your powerful intercession, the grace to know, love, and follow our Lord Jesus Christ more faithfully.
                </p>
                <p>
                  Teach us to share the Good News with others, and to lead our families, friends, and neighbours closer to Christ through our words and our lives.
                </p>
                <p>
                  Help us to embrace our crosses with faith and courage, trusting in the love and mercy of God.
                </p>
                <p>
                  Pray for our families, our parish community, and all those who seek God's grace and guidance.
                </p>
                <div className="prayer-concluding">
                  <p className="prayer-invocation">
                    <strong>St. Andrew the Apostle, pray for us.</strong>
                  </p>
                  <p className="prayer-amen">Amen.</p>
                </div>
              </div>
            ) : (
              <div className="prayer-content-ta">
                <p className="prayer-opening">மாட்சிமைமிகு புனித அந்திரேயா திருத்தூதரே,</p>
                <p>
                  இறைவனின் ஆட்டுக்குட்டியான இயேசுவை முதலில் அறிந்து, அவரைப் பின்பற்றிய திருத்தூதரே, உம்மைப் போற்றுகிறோம்.
                </p>
                <p>
                  உமது சகோதரர் புனித பேதுருவையும், உம்மைச் சந்தித்த பலரையும் கிறிஸ்துவிடம் வழிநடத்தியதுபோல, எங்களையும் ஆண்டவர் இயேசுவிடம் வழிநடத்தும்.
                </p>
                <p>
                  இறைவனின் அன்பினால் உந்தப்பட்டு, பிறரை கிறிஸ்துவிடம் அழைத்துச் செல்லும் பணிவும் அர்ப்பணிப்பும் எங்களுக்கு அருளும்.
                </p>
                <p>
                  சிலுவையின் உண்மையான பொருளைப் புரிந்துகொள்ள எங்களுக்குக் கற்றுத்தரும். எங்கள் அன்றாட வாழ்க்கையில் வரும் துன்பங்களையும் சோதனைகளையும் நம்பிக்கையுடன் ஏற்றுக்கொண்டு, அவற்றை கிறிஸ்துவைப் பின்பற்றும் பாதையாக மாற்றிக்கொள்ள அருள் புரியும்.
                </p>
                <p>
                  எங்கள் குடும்பங்களையும், எங்கள் பங்குத் திருச்சபையையும், எங்கள் சமூகத்தையும் உமது பரிந்துரையால் ஆண்டவரிடம் ஒப்படைக்கிறோம்.
                </p>
                <div className="prayer-concluding">
                  <p className="prayer-invocation">
                    <strong>புனித அந்திரேயா திருத்தூதரே, எங்களுக்காக வேண்டிக்கொள்ளும்.</strong>
                  </p>
                  <p className="prayer-amen">ஆமென்.</p>
                </div>
              </div>
            )}
          </div>

          <div className="prayer-card-footer">
            <span className="feast-reminder">
              {t("Feast Day: November 30 (Parish Celebration Nov 27–29)", "திருநாள்: நவம்பர் 30 (பங்கு திருவிழா நவம்பர் 27–29)")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Prayers;
