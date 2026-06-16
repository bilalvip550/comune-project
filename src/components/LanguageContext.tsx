"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { DICTIONARY, type TranslationKey } from "@/lib/i18n";

type Language = "ar" | "fr";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
  isRtl: boolean;
}

// Default Arabic values — safe for SSR / prerendering
const defaultContext: LanguageContextType = {
  language: "ar",
  toggleLanguage: () => {},
  t: (key: TranslationKey) => DICTIONARY[key]?.ar ?? key,
  isRtl: true,
};

const LanguageContext = createContext<LanguageContextType>(defaultContext);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && (savedLang === "ar" || savedLang === "fr")) {
      setLanguage(savedLang);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = language;
      localStorage.setItem("language", language);
    }
  }, [language, mounted]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ar" ? "fr" : "ar"));
  };

  const t = (key: TranslationKey): string => {
    const translation = DICTIONARY[key];
    if (!translation) return key;
    return translation[language] || translation.ar;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, isRtl: language === "ar" }}>
      <div dir={language === "ar" ? "rtl" : "ltr"}>{children}</div>
    </LanguageContext.Provider>
  );
}

// Safe hook — no longer throws; returns default Arabic context during SSR
export function useLanguage() {
  return useContext(LanguageContext);
}
