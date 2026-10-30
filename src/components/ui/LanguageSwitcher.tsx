import { useEffect, useRef, useState } from "react";
import { LOCALES, useI18n, type Locale } from "@/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t.lang.label}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/60 px-3 py-2 text-xs font-medium text-ink backdrop-blur transition hover:bg-white"
      >
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M2.5 10h15M10 2.5c2.2 2.3 2.2 12.7 0 15M10 2.5c-2.2 2.3-2.2 12.7 0 15" />
        </svg>
        {LOCALES[locale].short}
      </button>
      {open && (
        <ul className="absolute right-0 top-full z-50 mt-2 w-40 animate-pop overflow-hidden rounded-2xl border border-white/70 bg-white/95 p-1 shadow-soft backdrop-blur-xl">
          {(Object.keys(LOCALES) as Locale[]).map((l) => (
            <li key={l}>
              <button
                type="button"
                onClick={() => {
                  setLocale(l);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                  l === locale ? "bg-blush/60 text-ink" : "text-muted hover:bg-shell hover:text-ink"
                }`}
              >
                {LOCALES[l].label}
                <span className="text-[10px] tracking-wider opacity-60">{LOCALES[l].short}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
