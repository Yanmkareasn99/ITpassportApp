import React, { createContext, useContext, useMemo, useState } from "react";

type Language = "ja" | "en" | "vi";

type LocalizedText =
  | string
  | {
      ja?: string;
      en?: string;
      vi?: string;
      [key: string]: string | undefined;
    };

type LanguageContextValue = {
  language: Language;
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  changeLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (value: LocalizedText, fallback?: string) => string;
};

const translations: Record<Language, Record<string, string>> = {
  ja: {},
  en: {},
  vi: {},
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ja");

  const value = useMemo(() => {
    const t = (value: LocalizedText, fallback = ""): string => {
      if (!value) return fallback;

      if (typeof value === "string") {
        return translations[language][value] ?? value;
      }

      return (
        value[language] ??
        value.ja ??
        value.en ??
        value.vi ??
        fallback
      );
    };

    const changeLanguage = (newLanguage: Language) => {
      setLanguage(newLanguage);
    };

    const toggleLanguage = () => {
      setLanguage((prev) => (prev === "ja" ? "en" : "ja"));
    };

    return {
      language,
      currentLanguage: language,
      setLanguage,
      changeLanguage,
      toggleLanguage,
      t,
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}