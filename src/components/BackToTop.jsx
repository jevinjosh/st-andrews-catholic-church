import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const BackToTop = () => {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`back-to-top-btn back-to-top-reveal${visible ? " visible" : ""}`}
      onClick={scrollToTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={t("Back to top", "மேலே செல்ல")}
      title={t("Back to top", "மேலே செல்ல")}
    >
      <ArrowUp className="back-arrow" size={20} aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
