import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("stAndrewsLang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("stAndrewsLang", lang);
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
    document.body.classList.toggle("lang-ta", lang === "ta");
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ta" : "en"));

  const t = (enText, taText) => (lang === "ta" ? taText : enText);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
