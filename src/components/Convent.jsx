import React from "react";
import { useLang } from "../context/LanguageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const history = [
  {
    titleEn: "Founding & Roots (1883)",
    titleTa: "நிறுவலும் வேர்களும் (1883)",
    textEn:
      "The congregation of the Franciscan Sisters of St. Joseph was founded on February 13, 1883, by Most Rev. Bishop John Aelen (MHM) under the patronage of St. Joseph. Established with a mission to serve the underprivileged, the congregation placed a special emphasis on the liberation, dignity, and holistic development of women and female children.",
    textTa:
      "புனித யோசேப்பின் பிரான்சிஸ்கன் அருட்சகோதரிகள் சபை 1883 பிப்ரவரி 13 அன்று பேரருள் ஆயர் ஜான் ஏலன் (MHM) அவர்களால் புனித யோசேப்பின் பாதுகாவலில் நிறுவப்பட்டது. எளிய மக்களுக்கு சேவை செய்வதோடு, பெண்கள் மற்றும் பெண் குழந்தைகளின் விடுதலை, மாண்பு மற்றும் முழுமையான வளர்ச்சியை இச்சபை முதன்மை இலக்காகக் கொண்டுள்ளது.",
  },
  {
    titleEn: "Connection to St. Andrew’s",
    titleTa: "புனித அந்திரேயா பங்குடனான தொடர்பு",
    textEn:
      "Bishop John Aelen served as the Parish Priest of St. Andrew’s Church. It was in this very neighborhood that the early community took shape, leading to the solemn first profession of the pioneer sisters on March 19, 1887, at St. Andrew’s.",
    textTa:
      "ஆயர் ஜான் ஏலன் புனித அந்திரேயா திருச்சபையின் பங்குத்தந்தையாகப் பணியாற்றினார். இச்சூளைப் பகுதியில்தான் ஆரம்பகால சபை உருவானது; 1887 மார்ச் 19 அன்று முதல் முன்னோடி அருட்சகோதரிகள் புனித அந்திரேயா ஆலயத்தில் தங்களின் முதல் துறவற வாக்குறுதியை வழங்கினர்.",
  },
  {
    titleEn: "Educational Legacy",
    titleTa: "கல்விப் பாரம்பரியம்",
    textEn:
      "Alongside the convent, St. Joseph’s Girls’ Higher Secondary School was established in 1883. For generations, it has stood as a beacon of learning, moral formation, and empowerment for young women in Choolai and surrounding areas.",
    textTa:
      "கன்னியர் மடத்துடன் இணைந்து 1883-ஆம் ஆண்டு புனித யோசேப்பு பெண்கள் மேல்நிலைப் பள்ளி நிறுவப்பட்டது. பல தலைமுறைகளாக சூளை மற்றும் சுற்றுவட்டார இளம்பெண்களுக்கு அறிவு, ஒழுக்கம் மற்றும் மேம்பாட்டின் ஒளிவிளக்காக இப்பள்ளி திகழ்கிறது.",
  },
];

const pillars = [
  {
    titleEn: "Faith & Service",
    titleTa: "நம்பிக்கையும் சேவையும்",
    textEn:
      "Living out gospel values through daily prayer, pastoral support, and dedicated community service alongside St. Andrew’s Parish.",
    textTa:
      "தினசரி செபம், மேய்ப்புப் பணி மற்றும் புனித அந்திரேயா பங்குடனான அர்ப்பணிப்புமிகு சமூக சேவை மூலம் நற்செய்தி மதிப்பீடுகளை வாழ்தல்.",
  },
  {
    titleEn: "Empowerment Through Education",
    titleTa: "கல்வியால் மேம்பாடு",
    textEn:
      "Delivering accessible, quality education to young women, preparing them to lead with character, intelligence, and confidence.",
    textTa:
      "இளம்பெண்களுக்கு எளிதில் கிடைக்கக்கூடிய தரமான கல்வியை வழங்கி, நற்பண்பு, அறிவு மற்றும் தன்னம்பிக்கையுடன் வழிநடத்தத் தயார்படுத்துதல்.",
  },
  {
    titleEn: "Compassionate Outreach",
    titleTa: "இரக்கமிகு சமூகப் பணி",
    textEn:
      "Engaging in social welfare, advocating for women’s dignity, and supporting marginalized families across the region.",
    textTa:
      "சமூக நலப் பணிகளில் ஈடுபட்டு, பெண்களின் மாண்புக்காகக் குரல் கொடுத்து, பின்தங்கிய குடும்பங்களுக்கு ஆதரவு அளித்தல்.",
  },
];

const quickInformation = [
  {
    labelEn: "Congregation",
    labelTa: "துறவற சபை",
    valueEn: "Franciscan Sisters of St. Joseph (FSJ)",
    valueTa: "புனித யோசேப்பின் பிரான்சிஸ்கன் அருட்சகோதரிகள் (FSJ)",
  },
  {
    labelEn: "Founder",
    labelTa: "நிறுவனர்",
    valueEn: "Most Rev. Bishop John Aelen (MHM), 1883",
    valueTa: "பேரருள் ஆயர் ஜான் ஏலன் (MHM), 1883",
  },
  {
    labelEn: "Parish Association",
    labelTa: "பங்குத் தொடர்பு",
    valueEn: "St. Andrew’s Catholic Church, Choolai",
    valueTa: "புனித அந்திரேயா கத்தோலிக்க திருச்சபை, சூளை",
  },
  {
    labelEn: "Address",
    labelTa: "முகவரி",
    valueEn: "No. 124, Kalathiappa Street, Choolai, Chennai, Tamil Nadu 600007",
    valueTa: "எண் 124, காளத்தியப்பா தெரு, சூளை, சென்னை, தமிழ்நாடு 600007",
  },
  {
    labelEn: "Landmark",
    labelTa: "அடையாளம்",
    valueEn: "Adjacent to St. Andrew’s Catholic Church (No. 123)",
    valueTa: "புனித அந்திரேயா கத்தோலிக்க திருச்சபைக்கு (எண் 123) அருகில்",
  },
  {
    labelEn: "Generalate",
    labelTa: "தலைமை இல்லம்",
    valueEn: "FSJ Generalate, Bishop John Aelen Illam, St. Thomas Mount, Chennai",
    valueTa: "FSJ தலைமை இல்லம், ஆயர் ஜான் ஏலன் இல்லம், பரங்கிமலை, சென்னை",
  },
];

const Convent = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.1);

  return (
    <section id="convent" className="convent-section" ref={sectionRef} aria-labelledby="convent-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("RELIGIOUS COMMUNITY", "துறவறச் சமூகம்")}
          </span>
          <h2 id="convent-heading" className="section-title">
            {t(
              "Franciscan Sisters of St. Joseph (FSJ)",
              "புனித யோசேப்பின் பிரான்சிஸ்கன் அருட்சகோதரிகள் (FSJ)"
            )}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "St. Joseph’s Convent & School – Choolai, Chennai",
              "புனித யோசேப்பு கன்னியர் மடம் & பள்ளி – சூளை, சென்னை"
            )}
          </p>
        </div>

        <div className="convent-content">
          <section className="convent-about convent-panel" aria-labelledby="convent-about-heading">
            <h3 id="convent-about-heading">{t("About Us", "எங்களைப் பற்றி")}</h3>
            {lang === "en" ? (
              <>
                <p>
                  Driven by the Franciscan spirit of selfless service, love, and compassion, the{" "}
                  <strong>Franciscan Sisters of St. Joseph (FSJ)</strong> have been an integral part
                  of the local community for over a century. Located adjacent to the historic
                  St. Andrew’s Catholic Church on Kalathiappa Street, our convent and school are
                  dedicated to nurturing young minds, empowering women through education, and
                  serving society with faith and dedication.
                </p>
                <p>
                  Our mission is grounded in holistic development—fostering academic excellence,
                  moral integrity, and social responsibility in every student who walks through
                  our doors.
                </p>
              </>
            ) : (
              <>
                <p>
                  தன்னலமற்ற சேவை, அன்பு மற்றும் இரக்கம் என்ற பிரான்சிஸ்கன் ஆன்மிகத்தால் உந்தப்பட்ட{" "}
                  <strong>புனித யோசேப்பின் பிரான்சிஸ்கன் அருட்சகோதரிகள் (FSJ)</strong> ஒரு நூற்றாண்டுக்கும்
                  மேலாக இப்பகுதி மக்களின் வாழ்வில் ஒருங்கிணைந்த அங்கமாகத் திகழ்கின்றனர். காளத்தியப்பா தெருவில்
                  அமைந்துள்ள வரலாற்றுச் சிறப்புமிக்க புனித அந்திரேயா திருச்சபைக்கு அருகில் உள்ள எமது கன்னியர்
                  மடமும் பள்ளியும் இளைய தலைமுறையினரை வளர்க்கவும், கல்வியின் மூலம் பெண்களை மேம்படுத்தவும்,
                  நம்பிக்கையோடு சமூகப் பணி செய்யவும் அர்ப்பணிக்கப்பட்டுள்ளன.
                </p>
                <p>
                  எங்கள் வளாகத்தில் கால்பதிக்கும் ஒவ்வொரு மாணவியிடமும் கல்விச் சிறப்பு, ஒழுக்க நேர்மை மற்றும்
                  சமூகப் பொறுப்புணர்வை வளர்க்கும் முழுமையான வளர்ச்சியே எமது பணியின் அடித்தளமாகும்.
                </p>
              </>
            )}
          </section>

          <section className="convent-subsection" aria-labelledby="convent-history-heading">
            <div className="convent-subsection-heading">
              <span className="eyebrow-label">{t("OUR STORY", "எங்கள் வரலாறு")}</span>
              <h3 id="convent-history-heading">{t("Our History & Heritage", "எங்கள் வரலாறும் பாரம்பரியமும்")}</h3>
            </div>
            <div className="convent-card-grid">
              {history.map((item) => (
                <article className="convent-detail-card" key={item.titleEn}>
                  <h4>{lang === "en" ? item.titleEn : item.titleTa}</h4>
                  <p>{lang === "en" ? item.textEn : item.textTa}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="convent-subsection" aria-labelledby="convent-pillars-heading">
            <div className="convent-subsection-heading">
              <span className="eyebrow-label">{t("OUR MISSION", "எங்கள் நோக்கம்")}</span>
              <h3 id="convent-pillars-heading">{t("Key Pillars of Our Mission", "எங்கள் பணியின் முக்கியத் தூண்கள்")}</h3>
            </div>
            <div className="convent-card-grid convent-pillars-grid">
              {pillars.map((pillar) => (
                <article className="convent-detail-card convent-pillar-card" key={pillar.titleEn}>
                  <h4>{lang === "en" ? pillar.titleEn : pillar.titleTa}</h4>
                  <p>{lang === "en" ? pillar.textEn : pillar.textTa}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="convent-subsection" aria-labelledby="convent-campus-heading">
            <div className="convent-subsection-heading">
              <span className="eyebrow-label">{t("OUR CAMPUS", "எங்கள் வளாகம்")}</span>
              <h3 id="convent-campus-heading">{t("Our Campus & Institutions", "எங்கள் வளாகமும் நிறுவனங்களும்")}</h3>
            </div>
            <div className="convent-card-grid convent-campus-grid">
              <article className="convent-detail-card">
                <h4>
                  {t(
                    "St. Joseph’s Girls’ Higher Secondary School",
                    "புனித யோசேப்பு பெண்கள் மேல்நிலைப் பள்ளி"
                  )}
                </h4>
                <p>
                  {t(
                    "Our school offers a supportive, value-based academic environment where girls receive high-quality education, modern skills training, and ethical leadership guidance.",
                    "மாணவிகளுக்குத் தரமான கல்வி, நவீன திறன் பயிற்சி மற்றும் அறநெறி சார்ந்த தலைமைத்துவ வழிகாட்டுதலை வழங்கும் விழுமிய அடிப்படையிலான கல்விச் சூழலை எமது பள்ளி வழங்குகிறது."
                  )}
                </p>
                <p className="convent-focus">
                  <strong>{t("Focus Areas:", "முதன்மைப் பிரிவுகள்:")}</strong>{" "}
                  {t(
                    "Academic Excellence | Leadership & Sports | Value Education & Ethics",
                    "கல்விச் சிறப்பு | தலைமைத்துவம் & விளையாட்டு | விழுமியக் கல்வி & நன்னெறி"
                  )}
                </p>
                <p>
                  <strong>{t("Headmistress:", "தலைமையாசிரியை:")}</strong>{" "}
                  {t("Rev. Sr. Savariammal", "அருட்சகோதரி சவரியம்மாள்")}
                </p>
              </article>
              <article className="convent-detail-card">
                <h4>{t("St. Joseph’s Convent", "புனித யோசேப்பு கன்னியர் மடம்")}</h4>
                <p>
                  {t(
                    "The convent serves as the residence and spiritual anchor for the FSJ Sisters serving the Choolai parish and managing our local educational and social ministries.",
                    "சூளை பங்கில் சேவையாற்றும் மற்றும் உள்ளூர் கல்வி, சமூகப் பணிகளை வழிநடத்தும் FSJ அருட்சகோதரிகளின் இல்லமாகவும் ஆன்மிக மையமாகவும் இக்கன்னியர் மடம் திகழ்கிறது."
                  )}
                </p>
              </article>
            </div>
          </section>

          <section className="convent-information convent-panel" aria-labelledby="convent-information-heading">
            <h3 id="convent-information-heading">{t("Quick Information", "விரைவு தகவல்கள்")}</h3>
            <dl className="convent-information-list">
              {quickInformation.map((row) => (
                <div className="convent-information-row" key={row.labelEn}>
                  <dt>{lang === "en" ? row.labelEn : row.labelTa}</dt>
                  <dd>{lang === "en" ? row.valueEn : row.valueTa}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  );
};

export default Convent;
