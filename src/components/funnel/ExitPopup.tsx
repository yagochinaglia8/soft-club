import { useEffect, useRef, useState } from "react";
import { GotaGlow } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { TRIAL_PRICE } from "@/data/plans";
import { fmt, useI18n } from "@/i18n";

/**
 * Exit intent for the skin analysis:
 * - desktop: mouse leaves through the top of the window
 * - phone: the browser back button (one history entry is kept as a trap)
 * - anywhere: `requestOpen()` (e.g. logo / back on the first question)
 * Shows at most once per visit (after "stay" it will not reopen on mouse-leave).
 */
export function useExitIntent(enabled: boolean) {
  const [open, setOpen] = useState(false);
  const shown = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !shown.current) {
        shown.current = true;
        setOpen(true);
      }
    };
    // Back-button trap on phones
    window.history.pushState({ softExit: true }, "");
    // The back button never leaves the funnel: it keeps her on the page and shows the popup again
    const onPop = () => {
      shown.current = true;
      setOpen(true);
      window.history.pushState({ softExit: true }, "");
    };
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("popstate", onPop);
    };
  }, [enabled]);

  return { open, setOpen, requestOpen: () => setOpen(true) };
}

export function ExitPopup({ open, left, onStay, onLeave }: { open: boolean; left: number; onStay: () => void; onLeave?: () => void }) {
  const { t, money } = useI18n();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={t.analysis.exit.title}>
      <button className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onStay} aria-label={t.analysis.exit.stay} />
      <div className="relative w-full max-w-md animate-[fadeUp_.4s_cubic-bezier(.2,.7,.2,1)_both] overflow-hidden rounded-[2rem] bg-cream p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))] text-center shadow-soft sm:pb-6">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush">
          <GotaGlow className="h-9 w-8" />
        </span>
        <h2 className="mt-4 text-[1.9rem] leading-[1.1]">{t.analysis.exit.title}</h2>
        <p className="mx-auto mt-3 max-w-[30ch] text-[15px] leading-relaxed text-muted">{fmt(t.analysis.exit.text, { price: money(TRIAL_PRICE), left })}</p>
        <Button variant="glow" className="mt-6 w-full" onClick={onStay}>
          {t.analysis.exit.stay}
        </Button>
        {onLeave && (
          <button onClick={onLeave} className="mt-2 w-full py-2 text-sm text-muted">
            {t.analysis.exit.leave}
          </button>
        )}
      </div>
    </div>
  );
}
