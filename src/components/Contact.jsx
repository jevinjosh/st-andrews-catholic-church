import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Church, HeartHandshake, Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { SITE_CONFIG } from "../data/config";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Contact = () => {
  const { lang, t } = useLang();
  const sectionRef = useScrollReveal(0.08);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    petitionType: "general",
    intention: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim() || !formData.intention.trim()) {
      return;
    }
    // Frontend-ready placeholder: sets success state
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section" ref={sectionRef} aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header text-center">
          <span className="eyebrow-label">
            {t("GET IN TOUCH & VISIT US", "எங்களைத் தொடர்பு கொள்ள")}
          </span>
          <h2 id="contact-heading" className="section-title">
            {t("Contact & Parish Office", "தொடர்பு மற்றும் பங்கு அலுவலகம்")}
          </h2>
          <div className="gold-divider mx-auto" aria-hidden="true"></div>
          <p className="section-subtitle">
            {t(
              "We welcome your inquiries, prayer intentions, and visits to St. Andrew's Church in Choolai.",
              "உங்கள் வினாக்கள், செப விண்ணப்பங்கள் மற்றும் எமது திருச்சபைக்கான வருகையை அன்புடன் வரவேற்கிறோம்."
            )}
          </p>
        </div>

        <div className="contact-main-grid">
          {/* Contact Details & Office Hours Card */}
          <div className="contact-info-column">
            <div className="contact-card card-lift">
              <h3 className="contact-card-title">
                {t("Parish Information", "பங்கு விவரங்கள்")}
              </h3>

              <div className="contact-item">
                <div className="contact-icon-box" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div className="contact-item-text">
                  <span className="contact-label">{t("Church Address", "முகவரி")}</span>
                  <address className="contact-value not-italic">
                    {lang === "en" ? SITE_CONFIG.addressEn : SITE_CONFIG.addressTa}
                  </address>
                  <a
                    href={SITE_CONFIG.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directions-link"
                  >
                    <span>{t("Open in Google Maps", "கூகிள் வரைபடத்தில் திறக்க")}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-box" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div className="contact-item-text">
                  <span className="contact-label">{t("Telephone", "தொலைபேசி")}</span>
                  <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`} className="contact-value contact-link">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-box" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div className="contact-item-text">
                  <span className="contact-label">{t("Email Address", "மின்னஞ்சல்")}</span>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="contact-value contact-link">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-box" aria-hidden="true">
                  <Church size={20} />
                </div>
                <div className="contact-item-text">
                  <span className="contact-label">{t("Archdiocese", "உயர் மறைமாவட்டம்")}</span>
                  <span className="contact-value">
                    {t(
                      "Archdiocese of Madras-Mylapore",
                      "மதராஸ்-மயிலாப்பூர் உயர் மறைமாவட்டம்"
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Embedded Map */}
            <div className="map-embed-wrapper card-lift">
              <div className="map-header">
                <span className="map-header-title">
                  {t("Location Map", "இருப்பிட வரைபடம்")}
                </span>
                <a
                  href={SITE_CONFIG.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-gold"
                >
                  <span>{t("Get Directions", "வழித்தடம்")}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <div className="map-iframe-container">
                <iframe
                  title="St. Andrew's Catholic Church Location Map"
                  src="https://maps.google.com/maps?q=123+Kalathiappa+Street+Choolai+Chennai+Tamil+Nadu+600007&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Prayer Request / Service Petition Form */}
          <div className="petition-form-column">
            <div className="petition-card card-lift">
              <div className="petition-header">
                <span className="petition-badge">
                  <HeartHandshake size={15} aria-hidden="true" />
                  <span>{t("Prayer & Service Request", "செப மற்றும் திருப்பலி விண்ணப்பம்")}</span>
                </span>
                <h3 className="petition-title">
                  {t("Submit Your Prayer Petition", "உங்கள் செப விண்ணப்பத்தை சமர்ப்பிக்கவும்")}
                </h3>
                <p className="petition-sub">
                  {t(
                    "Our parish community and priests remember your intentions and special service requests in the Holy Mass and Eucharistic Adoration.",
                    "உங்கள் செப கருத்துக்கள் மற்றும் திருப்பலி விண்ணப்பங்களை எமது அருட்பணியாளர்கள் திருப்பலியிலும் நற்கருணை ஆராதனையிலும் நினைவுகூருவர்."
                  )}
                </p>
              </div>

              {formSubmitted ? (
                <div className="form-success-box" role="status" aria-live="polite">
                  <CheckCircle2 className="success-icon" size={40} aria-hidden="true" />
                  <h4>{t("Thank You!", "நன்றி!")}</h4>
                  <p>
                    {t(
                      "Your prayer intention / service request has been received. Our clergy and parish community will keep your prayers in the Holy Mass.",
                      "உங்கள் செப விண்ணப்பம் பெறப்பட்டது. எமது குருக்களும் பங்கு சமூகமும் உங்கள் கருத்துக்களை திருப்பலியில் நினைவுகூர்வர்."
                    )}
                  </p>
                  <button
                    className="btn btn-burgundy btn-sm mt-3"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: "", contact: "", petitionType: "general", intention: "" });
                    }}
                  >
                    {t("Submit Another Petition", "மற்றொரு விண்ணப்பம்")}
                  </button>
                </div>
              ) : (
                <form className="petition-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      {t("Full Name", "முழு பெயர்")} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={t("Enter your name", "உங்கள் பெயரை உள்ளிடவும்")}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact" className="form-label">
                      {t("Phone Number or Email", "தொலைபேசி எண் அல்லது மின்னஞ்சல்")} *
                    </label>
                    <input
                      type="text"
                      id="contact"
                      name="contact"
                      required
                      value={formData.contact}
                      onChange={handleInputChange}
                      placeholder={t("e.g. 9840000000 or name@example.com", "எ.கா. 9840000000 அல்லது name@example.com")}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="petitionType" className="form-label">
                      {t("Type of Request", "விண்ணப்ப வகை")}
                    </label>
                    <select
                      id="petitionType"
                      name="petitionType"
                      value={formData.petitionType}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="thanksgiving">
                        {t("Thanksgiving Mass", "நன்றி திருப்பலி")}
                      </option>
                      <option value="remembrance">
                        {t("Remembrance / Deceased Souls", "நினைவு திருப்பலி / ஆன்ம இளைப்பாற்றி")}
                      </option>
                      <option value="sick">
                        {t("Healing for the Sick & Suffering", "நோயாளிகளுக்கான நலம்")}
                      </option>
                      <option value="family">
                        {t("Family Blessings & Peace", "குடும்ப ஆசீர்வாதம் & அமைதி")}
                      </option>
                      <option value="general">
                        {t("General Prayer Petition", "பொதுவான செப விண்ணப்பம்")}
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="intention" className="form-label">
                      {t("Your Intention / Details", "உங்கள் விண்ணப்ப விபரம்")} *
                    </label>
                    <textarea
                      id="intention"
                      name="intention"
                      required
                      rows="4"
                      value={formData.intention}
                      onChange={handleInputChange}
                      placeholder={t(
                        "Please describe your prayer intention or service request...",
                        "உங்கள் செப விண்ணப்பம் அல்லது திருப்பலி கருத்துக்களை எழுதவும்..."
                      )}
                      className="form-input form-textarea"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-gold btn-ripple btn-block">
                    <HeartHandshake size={18} aria-hidden="true" />
                    <span>{t("Send Prayer Petition", "செப விண்ணப்பத்தை அனுப்புங்கள்")}</span>
                  </button>

                  <small className="form-privacy-note">
                    {t(
                      "Note: Form submissions are processed securely for church pastoral records.",
                      "குறிப்பு: செப கருத்துக்கள் பங்கு அலுவலகத்தில் நம்பிக்கையுடன் கையாளப்படும்."
                    )}
                  </small>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
