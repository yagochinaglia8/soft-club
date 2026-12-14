import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { en, type Dict } from "./locales/en";
import { pt } from "./locales/pt";
import { es } from "./locales/es";
import { fr } from "./locales/fr";
import { de } from "./locales/de";
import { it } from "./locales/it";
import { xEn, oEn, type XDict, type Overrides } from "./x/en";
import { xPt, oPt } from "./x/pt";
import { xEs, oEs } from "./x/es";
import { xFr, oFr } from "./x/fr";
import { xDe, oDe } from "./x/de";
import { xIt, oIt } from "./x/it";

export type FullDict = Dict & XDict;

/** Deep merge: values in `o` replace the same keys in `base` (arrays are replaced whole). */
function merge<T>(base: T, o: unknown): T {
  if (!o || typeof o !== "object" || Array.isArray(o)) return (o ?? base) as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(o as Record<string, unknown>)) out[k] = merge((base as Record<string, unknown>)[k], v);
  return out as T;
}
const build = (d: Dict, x: XDict, o: Overrides): FullDict => ({ ...merge(d, o), ...x });

export const LOCALES = {
  en: { label: "English", short: "EN", dict: build(en, xEn, oEn), intl: "en-IE" },
  pt: { label: "Português", short: "PT", dict: build(pt, xPt, oPt), intl: "pt-PT" },
  es: { label: "Español", short: "ES", dict: build(es, xEs, oEs), intl: "es-ES" },
  fr: { label: "Français", short: "FR", dict: build(fr, xFr, oFr), intl: "fr-FR" },
  de: { label: "Deutsch", short: "DE", dict: build(de, xDe, oDe), intl: "de-DE" },
  it: { label: "Italiano", short: "IT", dict: build(it, xIt, oIt), intl: "it-IT" },
} as const;

export type Locale = keyof typeof LOCALES;
const STORAGE_KEY = "softclub:locale";
const isLocale = (v: unknown): v is Locale => typeof v === "string" && v in LOCALES;

/**
 * Picks the language in this order:
 * 1. a choice the visitor made before (saved on this device)
 * 2. ?lang=xx in the URL (useful for ads per country)
 * 3. the phone / browser languages, in the visitor's order of preference
 * 4. English
 */
export function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLocale(fromUrl)) return fromUrl;
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of prefs) {
    const base = tag?.toLowerCase().split("-")[0];
    if (isLocale(base)) return base;
  }
  return "en";
}

/** Replaces {placeholders} in a string. */
export function fmt(str: string, vars: Record<string, string | number>) {
  return str.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

type Ctx = {
  locale: Locale;
  t: FullDict;
  setLocale: (l: Locale) => void;
  /** Formats euros the way the visitor’s language expects (€7 · 7 € · 7,00 €) */
  money: (value: number) => string;
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  };

  const value = useMemo<Ctx>(() => {
    const { dict, intl } = LOCALES[locale];
    const nf = (v: number) =>
      new Intl.NumberFormat(intl, {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: v % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      }).format(v);
    return { locale, t: dict, setLocale, money: nf };
  }, [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = LOCALES[locale].dict.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", LOCALES[locale].dict.meta.description);
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
