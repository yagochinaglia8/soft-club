import { useEffect, useState } from "react";
import { Photo } from "@/components/ui/Media";
import { Button, Arrow } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/i18n";

const KEY = "softclub:leadPopupSeen";
const DELAY_MS = 30_000;

/**
 * Pop-up shown once per visit, 30 seconds after she lands on the sales page.
 * Banner slot: public/images/popup-banner.jpg (16:9). Leads to the skin analysis.
 */
export function LeadPopup() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const id = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
    }, DELAY_MS);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={t.leadPopup.title}>
      <button className="absolute inset-0 animate-[fadeUp_.25s_ease-out_both] bg-ink/45 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label={t.leadPopup.dismiss} />
      <div className="relative w-full max-w-md animate-[fadeUp_.45s_cubic-bezier(.2,.7,.2,1)_both] overflow-hidden rounded-[2rem] bg-cream shadow-soft">
        <button
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-lg text-ink shadow-sm"
          aria-label={t.leadPopup.dismiss}
        >
          ×
        </button>
        {/* Banner slot */}
        <Photo file="popup-banner.jpg" ratio="16:9" tone="lilac" label={t.leadPopup.bannerLabel} className="aspect-[16/9] w-full" />
        <div className="p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))] sm:pb-6">
          <p className="eyebrow">{t.leadPopup.eyebrow}</p>
          <h2 className="mt-2 text-[1.9rem] leading-[1.08]">{t.leadPopup.title}</h2>
          <ul className="mt-4 space-y-2.5">
            {t.leadPopup.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[15px] leading-snug">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-ink">
                  <Icon name="check" className="h-3 w-3" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <Button to="/analysis" variant="glow" className="mt-6 w-full" onClick={() => setOpen(false)}>
            {t.leadPopup.cta} <Arrow />
          </Button>
          <button onClick={() => setOpen(false)} className="mt-2 w-full py-2 text-sm text-muted">
            {t.leadPopup.dismiss}
          </button>
        </div>
      </div>
    </div>
  );
}
