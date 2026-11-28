import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const PRIMARY_NAV_ITEMS = [
  { id: "home", path: "/", en: "Home", ta: "முகப்பு" },
  { id: "institutions", path: "/institutions", en: "Institutions", ta: "நிறுவனங்கள்" },
  { id: "news-events", path: "/news-events", en: "News & Events", ta: "செய்திகள்" },
  { id: "gallery", path: "/gallery", en: "Gallery", ta: "தொகுப்பு" },
  { id: "prayers", path: "/prayers", en: "Prayers", ta: "செபங்கள்" },
  { id: "contact", path: "/contact", en: "Contact", ta: "தொடர்பு" },
];

const MORE_NAV_ITEMS = [
  { id: "clergy", path: "/clergy", en: "Clergy", ta: "குருக்கள்" },
  { id: "history", path: "/history", en: "History", ta: "வரலாறு" },
  { id: "schedule", path: "/schedule", en: "Schedule", ta: "அட்டவணை" },
  { id: "anbiyams", path: "/anbiyams", en: "Anbiyams", ta: "அன்பியங்கள்" },
  { id: "ministries", path: "/ministries", en: "Ministries", ta: "சேவைகள்" },
  { id: "parish-council", path: "/parish-council", en: "Parish Council", ta: "பங்கு மன்றம்" },
  { id: "convent", path: "/convent", en: "Convent", ta: "கன்னியர் மடம்" },
];

const Header = () => {
  const { lang, toggleLang } = useLang();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const hamburgerRef = useRef(null);
  const moreRef = useRef(null);

  const isMoreActive = MORE_NAV_ITEMS.some((item) => item.path === location.pathname);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Close desktop "More" dropdown on outside click or Escape
  useEffect(() => {
    if (!moreOpen) return;
    const handleOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [moreOpen]);

  // Close mobile menu on outside click, Escape key, or desktop resize
  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = (e) => {
      if (!e.target.closest(".mobile-menu") && !e.target.closest(".hamburger-btn")) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1260) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOutside);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (path) => {
    setMenuOpen(false);
    setMoreOpen(false);
    if (path === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      <header
        id="site-header"
        className={`site-header${scrolled ? " scrolled" : ""}${lang === "ta" ? " lang-ta" : ""}`}
        role="banner"
      >
        <div className="header-inner">
          {/* Branding */}
          <Link
            to="/"
            className="header-brand"
            aria-label="Go to homepage"
            onClick={() => handleNavClick("/")}
          >
            <img
              src="/assets/images/church-logo.jpg"
              alt="St. Andrew's Church Logo"
              className="brand-logo"
              width="44"
              height="44"
            />
            <div className="brand-text">
              <span className="brand-name">St. Andrew's</span>
              <span className="brand-sub">
                {lang === "en" ? "Catholic Church, Choolai" : "கத்தோலிக்க திருச்சபை, சூளை"}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav" aria-label="Main navigation">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                onClick={() => handleNavClick(item.path)}
              >
                {lang === "en" ? item.en : item.ta}
              </NavLink>
            ))}

            <div
              ref={moreRef}
              className={`nav-more-dropdown${moreOpen ? " open" : ""}`}
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-more-btn${isMoreActive ? " active" : ""}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((prev) => !prev)}
              >
                <span>{lang === "en" ? "More" : "மேலும்"}</span>
                <ChevronDown size={14} className="nav-more-chevron" aria-hidden="true" />
              </button>

              <div className="nav-dropdown-menu" role="menu" aria-label={lang === "en" ? "More pages" : "மேலும் பக்கங்கள்"}>
                {MORE_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    role="menuitem"
                    className={({ isActive }) => `nav-dropdown-link${isActive ? " active" : ""}`}
                    onClick={() => handleNavClick(item.path)}
                  >
                    {lang === "en" ? item.en : item.ta}
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={lang === "en" ? "Switch to Tamil" : "Switch to English"}
            >
              <span className={lang === "en" ? "active-lang" : ""}>EN</span>
              <span className="lang-divider">|</span>
              <span className={lang === "ta" ? "active-lang" : ""}>தமிழ்</span>
            </button>

            <button
              ref={hamburgerRef}
              type="button"
              className={`hamburger-btn${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen((p) => !p)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <div className="mobile-brand-info">
              <img
                src="/assets/images/church-logo.jpg"
                alt="St. Andrew's Church Logo"
                className="mobile-brand-logo"
                width="38"
                height="38"
              />
              <div className="mobile-brand-text">
                <span className="mobile-brand-name">St. Andrew's</span>
                <span className="mobile-brand-sub">
                  {lang === "en" ? "Catholic Church, Choolai" : "கத்தோலிக்க திருச்சபை, சூளை"}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => {
                setMenuOpen(false);
                hamburgerRef.current?.focus();
              }}
              aria-label="Close navigation menu"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {PRIMARY_NAV_ITEMS.map((item, i) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
                style={{ animationDelay: `${i * 0.04}s` }}
                onClick={() => handleNavClick(item.path)}
              >
                {lang === "en" ? item.en : item.ta}
              </NavLink>
            ))}

            <div className={`mobile-more-group${mobileMoreOpen || isMoreActive ? " open" : ""}`}>
              <button
                type="button"
                className={`mobile-nav-link mobile-more-toggle${isMoreActive ? " active" : ""}`}
                aria-expanded={mobileMoreOpen || isMoreActive}
                onClick={() => setMobileMoreOpen((prev) => !prev)}
              >
                <span>{lang === "en" ? "More" : "மேலும்"}</span>
                <ChevronDown size={16} className="mobile-more-chevron" aria-hidden="true" />
              </button>
              <div className="mobile-subnav">
                {MORE_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={({ isActive }) => `mobile-nav-link mobile-subnav-link${isActive ? " active" : ""}`}
                    onClick={() => handleNavClick(item.path)}
                  >
                    {lang === "en" ? item.en : item.ta}
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>
          <div className="mobile-lang-toggle">
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label="Toggle language"
            >
              <span className={lang === "en" ? "active-lang" : ""}>EN</span>
              <span className="lang-divider">|</span>
              <span className={lang === "ta" ? "active-lang" : ""}>தமிழ்</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="scroll-progress-bar" aria-hidden="true">
      <div className="scroll-progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
};

export default Header;
