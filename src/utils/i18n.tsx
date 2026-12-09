import React, { createContext, useContext } from 'react';
import type { AppLanguage } from '../types/pregnancy';

interface LanguageContextValue {
  lang: AppLanguage;
  tr: (vi: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  tr: (vi) => vi,
});

export const LanguageProvider: React.FC<{
  language: AppLanguage;
  children: React.ReactNode;
}> = ({ language, children }) => {
  const value: LanguageContextValue = {
    lang: language,
    tr: (vi, en) => (language === 'en' ? en : vi),
  };
  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export function useAppLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
