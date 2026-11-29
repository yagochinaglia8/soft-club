import { useEffect, useRef } from "react";
import { UPSELLS, type UpsellId } from "@/data/plans";
import { useFunnel } from "@/context/FunnelContext";
import { Button } from "@/components/ui/Button";
import { PdfCover } from "@/components/ui/PdfCover";
import { Blob } from "@/components/ui/Blob";
import { track } from "@/lib/analytics";
import { fmt, useI18n } from "@/i18n";

/**
 * In-app upsell (bottom sheet on phones, centred card on desktop).
 * Demo: "buying" just adds it to the library. Go live: link to a Stripe Payment Link per product.
 */
export function UpsellSheet({ id, onClose }: { id: UpsellId | null; onClose: () => void }) {
  const { t, money } = useI18n();
  const { state, update } = useFunnel();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!id) return;
    track("view_offer", { step: "app_upsell", id });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [id]);

  if (!id) return null;
  const copy = t.upsells[id];
  const owned = state.owned.includes(id);
  const buy = () => {
    track("purchase", { upsell: id, value: UPSELLS[id].price });
    update({ owned: [...state.owned, id] });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={copy.name}>
      <button className="absolute inset-0 animate-[fadeUp_.2s_ease-out_both] bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-label={t.upsells.close} />
      <div className="relative w-full max-w-md animate-[fadeUp_.35s_cubic-bezier(.2,.7,.2,1)_both] rounded-t-[2rem] bg-cream p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))] shadow-soft sm:rounded-[2rem] sm:pb-6">
        <span className="mx-auto mb-5 block h-1 w-10 rounded-full bg-line sm:hidden" />
        <div className="flex gap-4">
          {id === "map" ? (
            <PdfCover title={copy.name} className="w-20 self-start" />
          ) : (
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-b from-sage to-blush">
              <Blob tone="sage" shape="peak" blur={5} className="absolute inset-0 h-full w-full translate-y-3" />
              <span className="absolute left-2 top-2 rounded bg-ink px-1 text-[8px] text-cream">21</span>
            </div>
          )}
          <div>
            <p className="eyebrow">{t.upsells.eyebrow}</p>
            <p className="mt-1 text-2xl leading-tight">{copy.name}</p>
            <p className="text-xs text-muted">{copy.tag}</p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">{copy.text}</p>
        <ul className="mt-4 space-y-2 text-[15px]">
          {copy.bullets.map((b) => (
            <li key={b} className="flex items-center gap-2.5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-sage text-[10px]">✓</span>
              {b}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">
          {t.upsells.memberPrice} · <span className="text-2xl text-ink">{money(UPSELLS[id].price)}</span> {t.upsells.oneTime}
        </p>
        {owned ? (
          <p className="mt-5 rounded-full bg-sage px-5 py-3.5 text-center">{t.upsells.added}</p>
        ) : (
          <Button className="mt-5 w-full" onClick={buy}>
            {fmt(t.upsells.cta, { price: money(UPSELLS[id].price) })}
          </Button>
        )}
        <button onClick={onClose} className="mt-3 w-full py-2 text-sm text-muted">
          {t.upsells.close}
        </button>
        <p className="text-center text-[11px] text-muted/80">{t.upsells.demo}</p>
      </div>
    </div>
  );
}
