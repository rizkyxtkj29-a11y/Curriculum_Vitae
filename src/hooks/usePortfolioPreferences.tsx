"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Locale, ThemeMode } from "@/types/portfolio";
import { SITE_CONFIG } from "@/data/site";
import { TRANSLATIONS, type TranslationDictionary } from "@/data/translations";

const THEME_STORAGE_KEY = "rizky_portfolio_theme";
const LOCALE_STORAGE_KEY = "rizky_portfolio_locale";

interface PreferencesContextValue {
  theme: ThemeMode;
  locale: Locale;
  t: TranslationDictionary;
  mounted: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === LOCALE_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch {
    return "dark";
  }
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === "id" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

const getServerThemeSnapshot = (): ThemeMode => "dark";
const getServerLocaleSnapshot = (): Locale => "en";
const emptySubscribe = () => () => {};

function applyThemeToDocument(theme: ThemeMode) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

function applyLocaleToDocument(locale: Locale) {
  document.documentElement.lang = locale;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", SITE_CONFIG.seo.description[locale]);
  }
  if (window.location.pathname === "/") {
    document.title = SITE_CONFIG.seo.title[locale];
  }
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getServerThemeSnapshot);
  const locale = useSyncExternalStore(subscribe, getLocaleSnapshot, getServerLocaleSnapshot);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    applyLocaleToDocument(locale);
  }, [locale]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors in private browsing contexts
    }
    applyThemeToDocument(nextTheme);
    emitChange();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    setTheme(next);
  }, [setTheme]);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors
    }
    applyLocaleToDocument(nextLocale);
    emitChange();
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getLocaleSnapshot();
    const next: Locale = current === "en" ? "id" : "en";
    setLocale(next);
  }, [setLocale]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      locale,
      t: TRANSLATIONS[locale],
      mounted,
      setTheme,
      toggleTheme,
      setLocale,
      toggleLocale,
    }),
    [theme, locale, mounted, setTheme, toggleTheme, setLocale, toggleLocale]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePortfolioPreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePortfolioPreferences must be used within PreferencesProvider.");
  }
  return ctx;
}
