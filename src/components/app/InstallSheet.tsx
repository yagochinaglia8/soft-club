import { useEffect, useRef } from "react";
import { GotaGlow } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useInstall } from "@/lib/install";
import { useI18n } from "@/i18n";

/** Install Soft Club Wellness on the home screen — iPhone steps or Android one-tap. */
export function InstallSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const { canPrompt, prompt, ios } = useInstall();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);
  if (!open) return null;

  const block = (title: string, steps: string[], highlight: boolean) => (
    <div className={`rounded-3xl p-4 ${highlight ? "bg-white shadow-soft" : "bg-shell"}`}>
      <p className="font-medium">{title}</p>
      <ol className="mt-2 space-y-1.5 text-sm text-muted">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-2.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lavender text-[11px] text-ink">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={t.install.title}>
      <button className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-label={t.upsells.close} />
      <div className="relative w-full max-w-md animate-[fadeUp_.35s_cubic-bezier(.2,.7,.2,1)_both] rounded-t-[2rem] bg-cream p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))] shadow-soft sm:rounded-[2rem] sm:pb-6">
        <span className="mx-auto mb-5 block h-1 w-10 rounded-full bg-line sm:hidden" />
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-soft">
            <GotaGlow className="h-8 w-7" />
          </span>
          <div>
            <h2 className="text-2xl">{t.install.title}</h2>
            <p className="text-sm text-muted">{t.install.text}</p>
          </div>
        </div>
        <div className="mt-5 space-y-3">
          {block(t.install.ios.label, t.install.ios.steps, ios)}
          {block(t.install.android.label, t.install.android.steps, !ios)}
        </div>
        {canPrompt && (
          <Button className="mt-5 w-full" onClick={() => prompt().then((ok) => ok && onClose())}>
            {t.install.android.button}
          </Button>
        )}
        <button onClick={onClose} className="mt-3 w-full py-2 text-sm text-muted">
          {t.install.done}
        </button>
      </div>
    </div>
  );
}
