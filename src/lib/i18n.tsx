"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { TRANSLATIONS, type Lang, type TKey } from "@/content/i18n";

const STORAGE_KEY = "wooom-lang";
const DEFAULT_LANG: Lang = "en";

type LangContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  // Server + first client render always use the default so hydration is
  // deterministic. The localStorage value (if any) is applied in an effect
  // right after mount — this trades a brief flash on first visit for clean
  // SSR. Acceptable for a sandbox.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "is") setLangState(stored);
    } catch {
      // localStorage may be unavailable (private mode etc.) — keep default.
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Swallow — toggle still works in-memory.
    }
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used inside a <LangProvider>.");
  }
  return ctx;
}

/**
 * Translation hook. Returns a function `t(key)` that resolves to the string
 * for the currently active language.
 *
 * Usage:
 *   const t = useT();
 *   return <button>{t("cta.subscribe")}</button>;
 */
export function useT() {
  const { lang } = useLang();
  return useCallback((key: TKey) => TRANSLATIONS[key][lang], [lang]);
}
