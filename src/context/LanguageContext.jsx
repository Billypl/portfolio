import { useState, useEffect } from "react";
import { translations } from "../i18n/translations";
import { LanguageContext } from "./useLanguage";

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    if (saved) return saved;
    return navigator.language.startsWith("pl") ? "pl" : "en";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (path) =>
    path.split(".").reduce((obj, key) => obj?.[key], translations[lang]) ?? path;

  const toggleLang = () =>
    setLang((prev) => (prev === "pl" ? "en" : "pl"));

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
