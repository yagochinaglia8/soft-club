import { useRef, useState } from "react";
import { Photo } from "@/components/ui/Media";
import { GotaGlow } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useInstall } from "@/lib/install";
import { fmt, useI18n } from "@/i18n";

const ART = ["", "routines/face-wake-3.jpg", "routines/pilates-core-3.jpg", "", "routines/eyes-1.jpg"];

/** First visit tutorial: swipe sideways. Last slide asks to install the app and turn on reminders. */
export function Tour({ onDone, onInstall, notify, onNotify }: { onDone: () => void; onInstall: () => void; notify: boolean; onNotify: () => void }) {
  const { t } = useI18n();
  const T = t.tour;
  const total = T.slides.length + 1;
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const { installed } = useInstall();
  const go = (n: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  const blocked = typeof Notification !== "undefined" && Notification.permission === "denied";

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#F4F1FB] pt-[env(safe-area-inset-top,0px)]" role="dialog" aria-modal="true" aria-label={T.slides[0].title}>
      <div className="flex justify-end p-4">
        <button onClick={onDone} className="rounded-full px-4 py-2 text-sm text-muted">{T.skip}</button>
      </div>
      <div
        ref={track}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {T.slides.map((s, n) => (
          <section key={s.title} className="flex w-full shrink-0 snap-center flex-col items-center justify-center px-8 text-center">
            <div className="relative mb-8 grid h-64 w-52 place-items-center overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#E3DBF5,#FBE3EA)] shadow-soft">
              {ART[n] ? <Photo file={ART[n]} ratio="4:5" tone="lilac" bare className="absolute inset-0" /> : n === 3 ? <LevelArt label={`${fmt(t.home2.level, { n: 5 })} · ${t.progress2.levels[4]}`} /> : <GotaGlow className="h-24 w-20" />}
            </div>
            <h2 className="max-w-xs text-[2rem] leading-[1.1]">{s.title}</h2>
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">{s.text}</p>
          </section>
        ))}
        <section className="flex w-full shrink-0 snap-center flex-col items-center justify-center px-8 text-center">
          <span className="mb-8 grid h-28 w-28 place-items-center rounded-[2rem] bg-white text-5xl shadow-soft">📲</span>
          <h2 className="max-w-xs text-[2rem] leading-[1.1]">{T.finalTitle}</h2>
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">{T.finalText}</p>
          <div className="mt-6 w-full max-w-xs space-y-2">
            {!installed && (
              <Button variant="ghost" className="w-full" onClick={onInstall}>{T.install}</Button>
            )}
            <Button variant="ghost" className="w-full" onClick={onNotify} disabled={notify || blocked}>
              {notify ? T.notifyOn : T.notify}
            </Button>
            {blocked && <p className="text-xs text-muted">{T.notifyBlocked}</p>}
          </div>
        </section>
      </div>
      <div className="flex items-center justify-between gap-4 p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))]">
        <div className="flex gap-1.5">
          {Array.from({ length: total }, (_, n) => (
            <span key={n} className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-[#9D88D8]" : "w-2 bg-line"}`} />
          ))}
        </div>
        {i < total - 1 ? (
          <Button onClick={() => go(i + 1)}>{T.next}</Button>
        ) : (
          <Button variant="glow" onClick={onDone}>{T.start}</Button>
        )}
      </div>
    </div>
  );
}

function LevelArt({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2 text-4xl">🌱🌸👑</div>
      <div className="h-3 w-36 rounded-full bg-white/70"><span className="block h-full w-2/3 rounded-full bg-[#9D88D8]" /></div>
      <p className="text-sm font-semibold">{label}</p>
    </div>
  );
}
