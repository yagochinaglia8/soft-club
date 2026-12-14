import { useEffect, useState, type ReactNode } from "react";
import { Photo } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";
import { GotaGlow } from "@/components/ui/Logo";
import { stepPhoto, type Routine } from "@/data/routines";
import { pad } from "@/lib/urgency";
import { useI18n } from "@/i18n";

/** Full-screen routine: one real photo per step, a gentle timer, previous / next. */
/** Soft chime at the end of each step (when sound is on). */
function chime() {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 1);
  } catch {
    /* no audio */
  }
}

export function RoutinePlayer({ routine, onClose, onFinish, extra, sound = true }: { routine: Routine | null; onClose: () => void; onFinish: (r: Routine) => void; extra?: ReactNode; sound?: boolean }) {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(true);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!routine) return;
    setStep(0);
    setFinished(false);
    setRunning(true);
    setLeft(routine.seconds[0]);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [routine]);

  useEffect(() => {
    if (!routine || !running || finished) return;
    const id = setInterval(
      () =>
        setLeft((l) => {
          if (l === 1 && sound) chime();
          return Math.max(0, l - 1);
        }),
      1000
    );
    return () => clearInterval(id);
  }, [routine, running, finished, step]);

  if (!routine) return null;
  const copy = t.routines[routine.id];
  const total = routine.seconds.length;
  const go = (n: number) => {
    if (n >= total) {
      setFinished(true);
      onFinish(routine);
      return;
    }
    const s = Math.max(0, n);
    setStep(s);
    setLeft(routine.seconds[s]);
    setRunning(true);
  };
  const pct = 1 - left / routine.seconds[step];

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-[#F4F1FB] pt-[env(safe-area-inset-top,0px)]" role="dialog" aria-modal="true" aria-label={copy.title}>
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col px-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))]">
        <div className="flex items-center justify-between py-3">
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow-sm" aria-label={t.upsells.close}>
            ×
          </button>
          <p className="text-sm text-muted">{copy.title}</p>
          <span className="w-10 text-right text-xs tabular-nums text-muted">
            {Math.min(step + 1, total)}/{total}
          </span>
        </div>
        <div className="flex gap-1">
          {routine.seconds.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white">
              <span className="block h-full rounded-full bg-[#9D88D8] transition-[width] duration-1000 ease-linear" style={{ width: finished || i < step ? "100%" : i === step ? `${pct * 100}%` : "0%" }} />
            </span>
          ))}
        </div>

        {finished ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <span className="grid h-24 w-24 animate-pop place-items-center rounded-full bg-white shadow-soft">
              <GotaGlow className="h-12 w-10" />
            </span>
            <h2 className="mt-6 text-3xl">{t.player.doneTitle}</h2>
            <p className="mt-2 max-w-[28ch] text-muted">{t.player.doneText}</p>
            {extra}
            <Button variant={extra ? "ghost" : "primary"} className="mt-3 w-full" onClick={onClose}>
              {t.player.back}
            </Button>
          </div>
        ) : (
          <>
            <div className="relative mt-4 min-h-[180px] w-full flex-1 overflow-hidden rounded-[2rem] shadow-soft">
              <Photo key={step} file={stepPhoto(routine.id, step + 1)} ratio="4:5" tone={routine.tone} className="absolute inset-0 animate-[fadeUp_.4s_ease-out_both]" />
              <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 font-display text-lg tabular-nums">
                {pad(Math.floor(left / 60))}:{pad(left % 60)}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t.player.step.replace("{n}", String(step + 1))}</p>
              <h2 className="mt-1 text-2xl leading-tight">{copy.steps[step]?.title}</h2>
              <p className="mt-2 min-h-[3em] text-[15px] leading-relaxed text-muted">{copy.steps[step]?.text}</p>
            </div>
            <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-3">
              <button onClick={() => go(step - 1)} disabled={step === 0} className="grid h-12 w-12 place-items-center rounded-full bg-white text-xl shadow-sm disabled:opacity-40" aria-label={t.player.prev}>
                ‹
              </button>
              <button onClick={() => setRunning((r) => !r)} className="h-12 rounded-full bg-white text-sm shadow-sm">
                {running ? t.player.pause : t.player.play}
              </button>
              <button onClick={() => go(step + 1)} className="grid h-12 min-w-12 place-items-center rounded-full bg-ink px-4 text-sm text-cream" aria-label={t.player.next}>
                {step === total - 1 ? t.player.finish : "›"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
