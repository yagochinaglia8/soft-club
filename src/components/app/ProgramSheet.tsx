import { Photo } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";
import { PROGRAMS, routineById, routineMinutes, stepPhoto, type ProgramId, type Routine } from "@/data/routines";
import { fmt, useI18n } from "@/i18n";

/** Program details: what's inside, who it's for, duration. */
export function ProgramSheet({ id, locked, onClose, onStart, onUnlock }: { id: ProgramId | null; locked: boolean; onClose: () => void; onStart: (r: Routine) => void; onUnlock: () => void }) {
  const { t } = useI18n();
  if (!id) return null;
  const p = PROGRAMS.find((x) => x.id === id)!;
  const copy = t.programs[id];
  const routines = p.routines.map(routineById);
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={copy.name}>
      <button className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-label={t.upsells.close} />
      <div className="relative max-h-[92svh] w-full max-w-md animate-[fadeUp_.35s_cubic-bezier(.2,.7,.2,1)_both] overflow-y-auto rounded-t-[2rem] bg-[#F4F1FB] pb-[calc(20px+env(safe-area-inset-bottom,0px))] sm:rounded-[2rem]">
        <div className="relative">
          <Photo file={stepPhoto(routines[0].id, 1)} ratio="16:9" tone={routines[0].tone} className="aspect-[16/10] w-full" />
          <button onClick={onClose} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-lg" aria-label={t.upsells.close}>
            ×
          </button>
        </div>
        <div className="p-5">
          <h2 className="text-3xl">{copy.name}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.text}</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              [t.programsUi.duration, fmt(t.programsUi.days, { n: p.days })],
              [t.programsUi.daily, `${routines.reduce((a, r) => a + routineMinutes(r), 0)} min`],
              [t.programsUi.level, t.programsUi.gentle],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white p-3">
                <p className="text-[11px] text-muted">{k}</p>
                <p className="mt-0.5 text-sm">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold">{t.programsUi.forWho}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{copy.forWho}</p>
          <p className="mt-5 text-sm font-semibold">{t.programsUi.inside}</p>
          <ul className="mt-2 space-y-2">
            {routines.map((r) => (
              <li key={r.id}>
                <button disabled={locked} onClick={() => onStart(r)} className="flex w-full items-center gap-3 rounded-2xl bg-white p-2.5 text-left disabled:opacity-60">
                  <Photo file={stepPhoto(r.id, 1)} ratio="1:1" tone={r.tone} bare className="h-12 w-12 shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px]">{t.routines[r.id].title}</span>
                    <span className="block text-xs text-muted">
                      {fmt(t.programsUi.photoSteps, { n: r.seconds.length })} · {routineMinutes(r)} min
                    </span>
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EEE8FB] text-xs">{locked ? "🔒" : "▶"}</span>
                </button>
              </li>
            ))}
          </ul>
          {locked ? (
            <Button className="mt-6 w-full" onClick={onUnlock}>
              {t.programsUi.unlock}
            </Button>
          ) : (
            <Button className="mt-6 w-full" onClick={() => onStart(routines[0])}>
              {t.programsUi.start}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
