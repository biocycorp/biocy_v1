import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { siteContentByLang, type Language, type SiteContent } from '../data/siteContent';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  content: SiteContent;
}

const STORAGE_KEY = 'biocy_lang';

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'es';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'es';
  });

  const content = siteContentByLang[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.meta.description);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang, content.meta.title, content.meta.description]);

  function setLang(next: Language) {
    setLangState(next);
  }

  function toggleLang() {
    setLangState((prev) => (prev === 'es' ? 'en' : 'es'));
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
