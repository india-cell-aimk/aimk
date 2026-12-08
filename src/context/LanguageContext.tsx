import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ta' | 'hi';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: <T>(en: T, ta: T, hi?: T) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('aimk_lang');
      if (saved === 'ta' || saved === 'en' || saved === 'hi') return saved;
    }
    return 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('aimk_lang', next);
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = <T,>(en: T, ta: T, hi?: T): T => {
    if (lang === 'ta') return ta;
    if (lang === 'hi') return hi !== undefined ? hi : en;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
