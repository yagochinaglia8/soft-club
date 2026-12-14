import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useMember, today, dayStr, glowScore, LEAGUES, MEDALS } from "@/lib/app";
import { fmt, useI18n } from "@/i18n";

const LEAGUE_COLORS = ["#C99A6B", "#B9BCC4", "#E2B64C", "#9FD3D1", "#B7A6E3"];
const MILESTONES = [1, 7, 21, 30, 60, 90, 180, 365];

/** Progress: level, glow score over 12 weeks, journey, numbers, feelings, calendar, medals and league. */
export function ProgressTab() {
  const { t } = useI18n();
  const P = t.progress2;
  const m = useMember();
  const d = today();
  const existing = m.state.checkins.find((c) => c.date === d);
  const [vals, setVals] = useState({ mood: existing?.mood ?? 3, sleep: existing?.sleep ?? 3, puffy: existing?.puffy ?? 3 });
  const [saved, setSaved] = useState(!!existing);

  // Glow score at the end of each of the last 12 weeks
  const trend = Array.from({ length: 12 }, (_, i) => {
    const date = dayStr((11 - i) * 7);
    return glowScore(m.result.score, m.result.potential, new Set([...m.activeDays].filter((x) => x <= date)), date);
  });
  const lo = Math.min(...trend, m.result.score) - 3;
  const hi = m.result.potential + 3;
  const y = (v: number) => 92 - ((v - lo) / (hi - lo)) * 84;
  const path = trend.map((v, i) => `${i ? "L" : "M"} ${(i / 11) * 300} ${y(v).toFixed(1)}`).join(" ");

  const save = () => {
    m.update((s) => ({ checkins: [...s.checkins.filter((c) => c.date !== d), { date: d, ...vals }] }));
    setSaved(true);
  };

  const last = m.state.checkins.slice(-14);
  const lv = m.level;
  const lg = m.league;
  const earned = m.medals.filter((x) => x.earned).length;

  return (
    <div className="stagger space-y-4 pb-4">
      <h1 className="text-[2.3rem] leading-tight sm:text-5xl">{t.progress.title}</h1>

      {/* Level */}
      <section className="overflow-hidden rounded-[2rem] bg-ink p-5 text-cream">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#B7A6E3,#E4A3B4)] font-display text-3xl text-ink">{lv.level}</span>
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-[0.18em] text-cream/60">{P.levelTitle}</p>
            <p className="font-display text-2xl">{P.levels[lv.index]}</p>
          </div>
          <p className="text-right font-display text-xl tabular-nums">{m.stats.points}<span className="block font-sans text-[11px] text-cream/60">pts</span></p>
        </div>
        <div className="mt-4 h-2.5 rounded-full bg-white/15">
          <span className="block h-full rounded-full bg-glow transition-all" style={{ width: `${Math.max(3, lv.progress * 100)}%` }} />
        </div>
        <p className="mt-2 text-xs text-cream/70">{lv.next ? fmt(P.xpToNext, { n: lv.next - m.stats.points }) : P.leagueTop}</p>
        <p className="mt-1 text-[11px] text-cream/50">{P.xpHow}</p>
      </section>

      {/* Glow score */}
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-muted">{P.scoreTitle}</p>
            <p className="font-display text-5xl leading-none">{m.glow}</p>
          </div>
          <p className="text-right text-xs text-muted">{fmt(t.progress.goal, { n: m.result.potential })}</p>
        </div>
        <svg viewBox="0 0 300 100" className="mt-4 w-full" preserveAspectRatio="none" role="img" aria-label={P.scoreTitle}>
          <line x1="0" x2="300" y1={y(m.result.potential)} y2={y(m.result.potential)} stroke="#E4A3B4" strokeDasharray="4 4" />
          <path d={`${path} L 300 100 L 0 100 Z`} fill="#EEE8FB" />
          <path d={path} fill="none" stroke="#9D88D8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="mt-1 flex justify-between text-[10px] text-muted"><span>{P.weeksTitle}</span><span>{t.result.now}</span></div>
        <p className="mt-3 text-xs leading-relaxed text-muted">{P.scoreText}</p>
      </section>

      {/* League */}
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-xl">{P.leagueTitle}</h2>
          <span className="rounded-full px-3 py-1 text-sm" style={{ background: LEAGUE_COLORS[lg.index] + "55" }}>🏆 {P.leagues[lg.index]}</span>
        </div>
        <div className="mt-4 grid grid-cols-5 gap-1.5">
          {P.leagues.map((name, i) => (
            <div key={name} className={`rounded-2xl p-2 text-center ${i <= lg.index ? "" : "opacity-40"}`} style={{ background: LEAGUE_COLORS[i] + (i === lg.index ? "77" : "33") }}>
              <p className="text-lg">{["🥉", "🥈", "🥇", "💠", "💎"][i]}</p>
              <p className="text-[10px] leading-tight">{name}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">
          {lg.next ? fmt(P.leagueNext, { n: lg.next - m.stats.monthPoints, league: P.leagues[lg.index + 1] }) : P.leagueTop}
        </p>
        <p className="mt-1 text-xs text-muted">{P.leagueText} {P.rankingSoon}</p>
        <div className="mt-3 h-2 rounded-full bg-[#EEE8FB]">
          <span className="block h-full rounded-full bg-[#9D88D8]" style={{ width: `${Math.min(100, (m.stats.monthPoints / LEAGUES[LEAGUES.length - 1]) * 100)}%` }} />
        </div>
      </section>

      {/* Journey */}
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="text-xl">{P.journeyTitle}</h2>
        <ol className="relative mt-4 space-y-3 pl-6">
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
          {MILESTONES.map((n, i) => {
            const reached = m.stats.activeDays.size >= n;
            const isNext = !reached && (i === 0 || m.stats.activeDays.size >= MILESTONES[i - 1]);
            return (
              <li key={n} className="relative flex items-center justify-between gap-3">
                <span className={`absolute -left-6 top-1 h-3.5 w-3.5 rounded-full border-2 ${reached ? "border-[#9D88D8] bg-[#9D88D8]" : isNext ? "border-rose bg-white" : "border-line bg-white"}`} />
                <span className={`text-[15px] ${reached ? "" : "text-muted"}`}>{P.milestones[i]}</span>
                {isNext && <span className="text-xs text-muted">{m.stats.activeDays.size}/{n}</span>}
                {reached && <span className="text-xs">✓</span>}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Numbers */}
      <section className="grid grid-cols-2 gap-3">
        {[
          [P.minutes, m.stats.minutes],
          [P.routines, m.stats.routines],
          [P.bestStreak, m.stats.bestStreak],
          [P.activeDays, m.stats.activeDays.size],
        ].map(([k, v]) => (
          <div key={k as string} className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-muted">{k}</p>
            <p className="mt-1 font-display text-3xl">{v}</p>
          </div>
        ))}
      </section>

      {/* Calendar: 12 weeks */}
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="text-xl">{P.weeksTitle}</h2>
        <div className="mt-4 grid grid-flow-col grid-rows-7 gap-1">
          {Array.from({ length: 84 }, (_, i) => {
            const day = dayStr(83 - i);
            const count = m.state.done.filter((x) => x.startsWith(day)).length;
            const bg = count === 0 ? "#EEE8FB" : count === 1 ? "#D6CBF2" : count === 2 ? "#B7A6E3" : "#9D88D8";
            return <span key={day} title={day} className={`aspect-square rounded-[4px] ${day === d ? "ring-2 ring-ink ring-offset-1" : ""}`} style={{ background: bg }} />;
          })}
        </div>
      </section>

      {/* Medals */}
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl">{P.medalsTitle}</h2>
          <span className="text-sm text-muted">{fmt(P.medalsCount, { n: earned, total: MEDALS.length })}</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {m.medals.map((x) => (
            <div key={x.id} className={`rounded-2xl p-3 text-center ${x.earned ? "bg-[linear-gradient(160deg,#EEE8FB,#FBE3EA)]" : "bg-shell opacity-55 grayscale"}`}>
              <p className="text-2xl">{x.earned ? x.icon : "🔒"}</p>
              <p className="mt-1 text-xs font-semibold leading-tight">{t.medals[x.id].name}</p>
              <p className="mt-0.5 text-[10px] leading-tight text-muted">{t.medals[x.id].text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How you feel */}
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="text-xl">{P.feelTitle}</h2>
        {last.length < 2 ? (
          <p className="mt-2 text-sm text-muted">{P.feelEmpty}</p>
        ) : (
          <div className="mt-3 space-y-3">
            {(["mood", "sleep", "puffy"] as const).map((k, j) => {
              const pts = last.map((c, i) => `${(i / (last.length - 1)) * 300},${40 - (c[k] - 1) * 9}`).join(" ");
              return (
                <div key={k} className="flex items-center gap-3">
                  <span className="w-20 text-xs text-muted">{P.feel[k]}</span>
                  <svg viewBox="0 0 300 44" className="h-9 flex-1" preserveAspectRatio="none">
                    <polyline points={pts} fill="none" stroke={["#9D88D8", "#E4A3B4", "#8FBF9A"][j]} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="w-6 text-right text-sm font-semibold">{last[last.length - 1][k]}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Check in */}
      <section id="checkin" className="rounded-[2rem] bg-[linear-gradient(160deg,#E3DBF5,#FBE3EA)] p-5">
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
                  {["😞", "😕", "🙂", "😊", "🤩"][n - 1]}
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
