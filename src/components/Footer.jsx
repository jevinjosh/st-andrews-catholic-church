import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import { SITE_CONFIG, SOCIAL_LINKS } from "../data/config";

const Footer = () => {
  const { lang, t } = useLang();
  const { pathname } = useLocation();

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer footer-reveal" role="contentinfo">
      <div className="container">
        <div className="footer-top-grid">
          {/* Column 1: Parish Identity */}
          <div className="footer-col footer-identity">
            <div className="footer-brand">
              <span className="footer-cross" aria-hidden="true">✝</span>
              <div>
                <h3 className="footer-title">St. Andrew's Church</h3>
                <span className="footer-sub">
                  {lang === "en" ? "Catholic Parish, Choolai" : "கத்தோலிக்க திருச்சபை, சூளை"}
                </span>
              </div>
            </div>
            <p className="footer-mission">
              {t(
                "A Mother Parish of Chennai, established in 1830. A community rooted in Christ, living in faith, hope, and charity across generations.",
                "1830 இல் நிறுவப்பட்ட சென்னையின் தாய் பங்கு. தலைமுறைகள் தோறும் கிறிஸ்துவில் வேரூன்றி, விசுவாசம், நம்பிக்கை மற்றும் அன்பில் வாழும் இறை சமூகம்."
              )}
            </p>

            {/* Social Media Links with Graceful Fallback */}
            <div className="footer-socials">
              <span className="social-label">{t("Connect with us:", "இணையத்தில்:")}</span>
              <div className="social-icons-row">
                {SOCIAL_LINKS.instagram ? (
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn"
                    aria-label="Instagram"
                  >
                    📷 Instagram
                  </a>
                ) : (
                  <span
                    className="social-icon-btn disabled"
                    title={t("Instagram link coming soon", "இன்ஸ்டாகிராம் இணைப்பு விரைவில்")}
                  >
                    📷 Instagram
                  </span>
                )}

                {SOCIAL_LINKS.youtube ? (
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn"
                    aria-label="YouTube"
                  >
                    ▶️ YouTube
                  </a>
                ) : (
                  <span
                    className="social-icon-btn disabled"
                    title={t("YouTube link coming soon", "யூடியூப் இணைப்பு விரைவில்")}
                  >
                    ▶️ YouTube
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">{t("Quick Links", "விரைவு இணைப்புகள்")}</h4>
            <ul className="footer-links-list">
              <li>
                <Link to="/" className="footer-link" onClick={handleHomeClick}>
                  {t("Home", "முகப்பு")}
                </Link>
              </li>
              <li>
                <Link to="/clergy" className="footer-link">
                  {t("Clergy", "குருக்கள்")}
                </Link>
              </li>
              <li>
                <Link to="/history" className="footer-link">
                  {t("Church History", "தேவாலய வரலாறு")}
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="footer-link">
                  {t("Mass Timings", "திருப்பலி அட்டவணை")}
                </Link>
              </li>
              <li>
                <Link to="/anbiyams" className="footer-link">
                  {t("24 Anbiyams", "24 அன்பியங்கள்")}
                </Link>
              </li>
              <li>
                <Link to="/ministries" className="footer-link">
                  {t("Ministries & Groups", "பங்கு அமைப்புகள்")}
                </Link>
              </li>
              <li>
                <Link to="/parish-council" className="footer-link">
                  {t("Parish Council", "பங்கு அருட்பணி பேரவை")}
                </Link>
              </li>
              <li>
                <Link to="/institutions" className="footer-link">
                  {t("School & Institutions", "பள்ளி & நிறுவனங்கள்")}
                </Link>
              </li>
              <li>
                <Link to="/convent" className="footer-link">
                  {t("Convent", "கன்னியர் மடம்")}
                </Link>
              </li>
              <li>
                <Link to="/news-events" className="footer-link">
                  {t("News & Feast", "செய்திகள் & திருவிழா")}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="footer-link">
                  {t("Photo Gallery", "புகைப்படங்கள்")}
                </Link>
              </li>
              <li>
                <Link to="/prayers" className="footer-link">
                  {t("Prayer to St. Andrew", "புனித அந்திரேயா செபம்")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  {t("Contact & Prayer Requests", "தொடர்பு & செப விண்ணப்பம்")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Liturgical Highlights */}
          <div className="footer-col">
            <h4 className="footer-heading">{t("Worship Highlights", "வழிபாட்டு சிறப்பம்சங்கள்")}</h4>
            <div className="footer-worship-card">
              <div className="worship-item">
                <span className="w-day">{t("Sundays", "ஞாயிறு")}</span>
                <span className="w-time">5:30 AM (Tam) • 7:15 AM (Tam)</span>
                <span className="w-time">9:00 AM (Eng) • 5:30 PM (Eng)</span>
              </div>
              <div className="worship-item">
                <span className="w-day">{t("Every Month 30th", "ஒவ்வொரு மாதமும் 30")}</span>
                <span className="w-time">6:30 PM — {t("St. Andrew's Car Procession", "சிறப்பு தேர்பவனி")}</span>
              </div>
              <div className="worship-item">
                <span className="w-day">{t("Adoration", "ஆராதனை")}</span>
                <span className="w-time">{t("Every Friday (Tamil) & 1st Wed (Eng)", "வெள்ளி (தமிழ்) & முதல் புதன் (ஆங்கிலம்)")}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="footer-col">
            <h4 className="footer-heading">{t("Parish Office", "பங்கு அலுவலகம்")}</h4>
            <address className="footer-address not-italic">
              <p>📍 {lang === "en" ? SITE_CONFIG.addressEn : SITE_CONFIG.addressTa}</p>
              <p>
                📞{" "}
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`} className="footer-contact-link">
                  {SITE_CONFIG.phone}
                </a>
              </p>
              <p>
                ✉️{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="footer-contact-link">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </address>

            <a
              href={SITE_CONFIG.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-gold mt-2"
            >
              🗺️ {t("Locate on Google Maps", "வரைபடத்தில் காண்க")}
            </a>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} {SITE_CONFIG.churchNameEn}, Choolai. All Rights Reserved.
          </p>
          <p className="footer-attribution">
            {t(
              "Archdiocese of Madras-Mylapore • Dedicated to St. Andrew the Apostle",
              "மதராஸ்-மயிலாப்பூர் உயர் மறைமாவட்டம் • புனித அந்திரேயா திருத்தூதருக்கு அர்ப்பணிக்கப்பட்டது"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
