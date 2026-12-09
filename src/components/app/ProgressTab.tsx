import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useMember, today } from "@/lib/app";
import { fmt, useI18n } from "@/i18n";

/** Progress: glow score trend, 4-week calendar and a 10-second daily check-in. */
export function ProgressTab() {
  const { t } = useI18n();
  const m = useMember();
  const d = today();
  const existing = m.state.checkins.find((c) => c.date === d);
  const [vals, setVals] = useState({ mood: existing?.mood ?? 3, sleep: existing?.sleep ?? 3, puffy: existing?.puffy ?? 3 });
  const [saved, setSaved] = useState(!!existing);

  const days = Array.from({ length: 28 }, (_, i) => new Date(Date.now() - (27 - i) * 86400000).toISOString().slice(0, 10));
  // Glow trend: starting score + 2 points per active day, cumulative (shown as an estimate)
  let acc = m.result.score;
  const trend = days.map((day) => (m.activeDays.has(day) ? (acc = Math.min(99, acc + 2)) : acc));
  const min = Math.min(...trend) - 4;
  const max = Math.max(...trend, m.result.potential) + 2;
  const y = (v: number) => 90 - ((v - min) / (max - min)) * 80;
  const path = trend.map((v, i) => `${i ? "L" : "M"} ${(i / 27) * 300} ${y(v).toFixed(1)}`).join(" ");

  const save = () => {
    m.update({ checkins: [...m.state.checkins.filter((c) => c.date !== d), { date: d, ...vals }] });
    setSaved(true);
  };

  return (
    <div className="stagger">
      <h1 className="text-[2.3rem] leading-tight sm:text-5xl">{t.progress.title}</h1>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          [t.progress.glow, m.glow],
          [t.progress.streak, m.streak],
          [t.progress.total, m.state.done.length],
        ].map(([k, v]) => (
          <div key={k as string} className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-muted">{k}</p>
            <p className="mt-1 font-display text-3xl">{v}</p>
          </div>
        ))}
      </div>

      <section className="mt-4 rounded-[2rem] bg-white p-5 shadow-sm">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl">{t.progress.trend}</h2>
          <span className="text-xs text-muted">{fmt(t.progress.goal, { n: m.result.potential })}</span>
        </div>
        <svg viewBox="0 0 300 100" className="mt-4 w-full" preserveAspectRatio="none" role="img" aria-label={t.progress.trend}>
          <line x1="0" x2="300" y1={y(m.result.potential)} y2={y(m.result.potential)} stroke="#E4A3B4" strokeDasharray="4 4" />
          <path d={`${path} L 300 100 L 0 100 Z`} fill="#EEE8FB" />
          <path d={path} fill="none" stroke="#9D88D8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <p className="mt-2 text-xs text-muted">{t.progress.trendNote}</p>
      </section>

      <section className="mt-4 rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="text-xl">{t.progress.calendar}</h2>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {days.map((day) => (
            <span
              key={day}
              title={day}
              className={`aspect-square rounded-xl ${m.activeDays.has(day) ? "bg-[#9D88D8]" : "bg-[#EEE8FB]"} ${day === d ? "ring-2 ring-ink ring-offset-2" : ""}`}
            />
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-[2rem] bg-[linear-gradient(160deg,#E3DBF5,#FBE3EA)] p-5">
        <h2 className="text-xl">{t.progress.checkin}</h2>
        <p className="text-sm text-ink/70">{t.progress.checkinText}</p>
        {(["mood", "sleep", "puffy"] as const).map((k) => (
          <div key={k} className="mt-4">
            <p className="text-sm">{t.progress.q[k]}</p>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    setVals((v) => ({ ...v, [k]: n }));
                    setSaved(false);
                  }}
                  className={`h-11 rounded-2xl text-sm transition ${vals[k] === n ? "bg-ink text-cream" : "bg-white/80"}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
        <Button className="mt-5 w-full" onClick={save} disabled={saved}>
          {saved ? t.progress.saved : t.progress.save}
        </Button>
      </section>
    </div>
  );
}
