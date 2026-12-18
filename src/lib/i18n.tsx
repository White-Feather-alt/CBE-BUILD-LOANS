import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "am" | "om";
export interface LocalizedText {
  en: string;
  am: string;
  om: string;
}

export const t = (text: LocalizedText, lang: Lang) => text[lang] || text.en;

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const I18nContext = createContext<I18nContextValue>({ lang: "en", setLang: () => {} });

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("cbe-language") as Lang | null;
    if (saved && ["en", "am", "om"].includes(saved)) {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
    const handler = (e: Event) => {
      const next = (e as CustomEvent<Lang>).detail;
      if (next) setLangState(next);
    };
    window.addEventListener("cbe-language-change", handler);
    return () => window.removeEventListener("cbe-language-change", handler);
  }, []);

  const setLang = (next: Lang) => {
    localStorage.setItem("cbe-language", next);
    document.documentElement.lang = next;
    setLangState(next);
    window.dispatchEvent(new CustomEvent("cbe-language-change", { detail: next }));
  };

  return <I18nContext.Provider value={{ lang, setLang }}>{children}</I18nContext.Provider>;
}

export const useLang = () => useContext(I18nContext);