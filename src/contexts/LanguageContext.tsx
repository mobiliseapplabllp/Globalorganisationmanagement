import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import enTranslations from '../translations/en';
import frTranslations from '../translations/fr';
import esTranslations from '../translations/es';
import heTranslations from '../translations/he';
import arTranslations from '../translations/ar';

// Language codes: en-GB, fr-FR, es-ES, he-IL, ar-SA
export type LanguageCode = 'en' | 'fr' | 'es' | 'he' | 'ar';

export const LANGUAGE_CONFIGS = {
  en: {
    code: 'en-GB',
    name: 'English',
    nativeName: 'English',
    dir: 'ltr' as const,
    flag: '🇬🇧',
  },
  fr: {
    code: 'fr-FR',
    name: 'French',
    nativeName: 'Français',
    dir: 'ltr' as const,
    flag: '🇫🇷',
  },
  es: {
    code: 'es-ES',
    name: 'Spanish',
    nativeName: 'Español',
    dir: 'ltr' as const,
    flag: '🇪🇸',
  },
  he: {
    code: 'he-IL',
    name: 'Hebrew',
    nativeName: 'עברית',
    dir: 'rtl' as const,
    flag: '🇮🇱',
  },
  ar: {
    code: 'ar-SA',
    name: 'Arabic',
    nativeName: 'العربية',
    dir: 'rtl' as const,
    flag: '🇸🇦',
  },
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  isRTL: boolean;
  dir: 'ltr' | 'rtl';
  languageConfig: typeof LANGUAGE_CONFIGS[LanguageCode];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

const translationsMap: Record<LanguageCode, Record<string, string>> = {
  en: enTranslations,
  fr: frTranslations,
  es: esTranslations,
  he: heTranslations,
  ar: arTranslations,
};

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    // Load saved language preference on initial render
    const savedLanguage = localStorage.getItem('language') as LanguageCode;
    return savedLanguage && translationsMap[savedLanguage] ? savedLanguage : 'en';
  });
  const [translations, setTranslations] = useState<Record<string, string>>(
    translationsMap[language]
  );

  const languageConfig = LANGUAGE_CONFIGS[language];
  const isRTL = languageConfig.dir === 'rtl';
  const dir = languageConfig.dir;

  useEffect(() => {
    // Load translations for the selected language
    try {
      const newTranslations = translationsMap[language];
      if (newTranslations) {
        setTranslations(newTranslations);
        console.log(`✓ Loaded ${Object.keys(newTranslations).length} translation keys for ${language}`);
      } else {
        console.error(`Translations not found for language: ${language}`);
        setTranslations(enTranslations);
      }
    } catch (error) {
      console.error('Error loading translations:', error);
      setTranslations(enTranslations);
    }

    // Update HTML dir and lang attributes for full RTL support
    document.documentElement.dir = dir;
    document.documentElement.lang = languageConfig.code;
    
    // Add RTL class to body for additional styling if needed
    if (isRTL) {
      document.body.classList.add('rtl');
      document.body.classList.remove('ltr');
    } else {
      document.body.classList.add('ltr');
      document.body.classList.remove('rtl');
    }
    
    console.log(`✓ Language switched to: ${languageConfig.nativeName} (${languageConfig.code}) - Direction: ${dir}`);
  }, [language, dir, isRTL, languageConfig]);

  const setLanguage = (lang: LanguageCode) => {
    if (translationsMap[lang]) {
      setLanguageState(lang);
      localStorage.setItem('language', lang);
      console.log(`✓ Language preference saved: ${lang}`);
    } else {
      console.error(`Language ${lang} is not supported`);
    }
  };

  // Translation function with fallback
  const t = (key: string): string => {
    const translation = translations[key];
    if (translation) {
      return translation;
    }
    
    // Fallback to English if translation missing
    const fallback = enTranslations[key];
    if (fallback) {
      console.warn(`Translation missing for key "${key}" in ${language}, using English fallback`);
      return fallback;
    }
    
    // If even English doesn't have it, return the key itself
    console.error(`Translation key "${key}" not found in any language`);
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL, dir, languageConfig }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
