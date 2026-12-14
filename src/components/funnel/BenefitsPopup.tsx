import { useEffect, useState } from "react";
import { Button, Arrow } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { GotaGlow } from "@/components/ui/Logo";
import { useI18n } from "@/i18n";

/** Pop up shown once, 30 seconds after the result appears: all the benefits and a button to the offer. */
export function BenefitsPopup({ onGo }: { onGo: () => void }) {
  const { t } = useI18n();
  const p = t.resultX.popup;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setOpen(true), 30_000);
    return () => clearTimeout(id);
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={p.title}>
      <button className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label={p.dismiss} />
      <div className="relative w-full max-w-md animate-[fadeUp_.45s_cubic-bezier(.2,.7,.2,1)_both] overflow-hidden rounded-[2rem] bg-cream shadow-soft">
        <div className="bg-[linear-gradient(135deg,#B7A6E3,#E4A3B4_60%,#FBE3D2)] px-6 pb-6 pt-7 text-ink">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/80"><GotaGlow className="h-7 w-6" /></span>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">{p.eyebrow}</p>
          <h2 className="mt-1 text-[1.8rem] leading-[1.1]">{p.title}</h2>
        </div>
        <div className="p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))] sm:pb-6">
          <ul className="space-y-2.5">
            {p.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[15px] leading-snug">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage"><Icon name="check" className="h-3 w-3" /></span>
                {b}
              </li>
            ))}
          </ul>
          <Button variant="glow" className="mt-6 w-full" onClick={onGo}>
            {p.cta} <Arrow />
          </Button>
          <button onClick={() => setOpen(false)} className="mt-2 w-full py-2 text-sm text-muted">{p.dismiss}</button>
        </div>
      </div>
    </div>
  );
}
