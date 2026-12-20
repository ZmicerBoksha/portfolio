import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Translations } from './types';
import { en } from './translations/en';
import { ru } from './translations/ru';

export type Language = 'en' | 'ru';

const STORAGE_KEY = 'zb-portfolio-lang';

const dictionaries: Record<Language, Translations> = { en, ru };

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Language resolution order:
 * 1. URL path segment (/portfolio/en/ or /portfolio/ru/) — shareable, indexable URLs.
 * 2. localStorage — the visitor's explicit previous choice on the bare root URL.
 * 3. Browser language, then English as the default.
 */
function langFromPath(): Language | null {
  const match = window.location.pathname.match(/\/(en|ru)\/?$/);
  return match ? (match[1] as Language) : null;
}

function getInitialLanguage(): Language {
  const fromUrl = langFromPath();
  if (fromUrl) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    // localStorage unavailable (private mode etc.) — fall through
  }
  if (navigator.language?.toLowerCase().startsWith('ru')) return 'ru';
  return 'en';
}

/** URL of the given language version under the current path, preserving hash and query. */
function urlForLang(lang: Language): string {
  const { pathname, search, hash } = window.location;
  // Drop an existing /en/ or /ru/ segment, then ensure a trailing slash.
  const clean = pathname.replace(/\/(en|ru)\/?$/, '').replace(/[^/]$/, '$&/');
  return `${clean}${lang}/${search}${hash}`;
}

function applyMeta(t: Translations) {
  document.documentElement.lang = t.meta.htmlLang;
  document.title = t.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.meta.ogTitle);
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute('content', t.meta.ogDescription);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    applyMeta(dictionaries[lang]);
  }, [lang]);

  // Keep state in sync with browser back/forward navigation between /en/ and /ru/.
  useEffect(() => {
    const onPopState = () => {
      const fromUrl = langFromPath();
      if (fromUrl) setLangState(fromUrl);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  /**
   * Switch language without a page reload: the URL is rewritten via
   * history.pushState so component state and scroll position survive.
   */
  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // persistence is best-effort
    }
    window.history.pushState({ lang: next }, '', urlForLang(next));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}