import { useState } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { LogoMark } from "@/components/ui/Logo";
import { Blob } from "@/components/ui/Blob";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { StatCard, Bars, Wave } from "@/components/dashboard/StatCard";
import { ProgramCard } from "@/components/dashboard/ProgramCard";
import { RhythmGauge } from "@/components/dashboard/RhythmGauge";
import { buildPlan } from "@/lib/plan";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { fmt, useI18n } from "@/i18n";


/** Member area — demo of the mini-SaaS experience. */
export default function AppHome() {
  const { t } = useI18n();
  const { state } = useFunnel();
  const TABS = t.app.tabs;
  const plan = buildPlan(state.answers);
  const [done, setDone] = useState<string[]>([]);
  const [tab, setTab] = useState(0);

  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const progress = Math.round((done.length / plan.focus.length) * 100);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.appHome.morning : hour < 18 ? t.appHome.afternoon : t.appHome.evening;

  return (
    <div className="min-h-screen bg-shell/70">
      <header className="sticky top-0 z-20 border-b border-line bg-cream/80 backdrop-blur-xl">
        <div className="container-soft flex items-center justify-between py-4">
          <LogoMark className="h-8 w-8" />
          <nav className="flex gap-1 rounded-full bg-white/70 p-1 text-sm">
            {TABS.map((t, i) => (
              <button
                key={t}
                onClick={() => setTab(i)}
                className={`rounded-full px-3 py-1.5 sm:px-4 ${tab === i ? "bg-ink text-cream" : "text-muted hover:text-ink"}`}
              >
                {t}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:block" />
          <span className="grid h-9 w-9 place-items-center rounded-full bg-blush text-sm">
            {(state.name || "S").charAt(0).toUpperCase()}
          </span>
          </div>
        </div>
      </header>

      <main className="container-soft py-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-muted">{greeting}</p>
            <h1 className="text-4xl sm:text-5xl">{state.name || t.appHome.welcome}</h1>
          </div>
          <span className="pill w-fit">{t.appHome.day}</span>
        </div>

        {tab !== 0 && (
          <div className="card mt-8 p-10 text-center text-muted">
            {fmt(t.appHome.soon, { tab: TABS[tab] })} ✨
          </div>
        )}

        {tab === 0 && (
          <>
            <div className="mt-8">
              <DayStrip />
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
              {/* Today's rituals */}
              <section className="card p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl">{t.appHome.rituals}</h2>
                  <span className="text-sm text-muted">{fmt(t.appHome.done, { value: progress })}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-lilac to-rose transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.focus.map((p) => {
                    const isDone = done.includes(p.id);
                    return (
                      <li key={p.id}>
                        <button
                          onClick={() => toggle(p.id)}
                          className={`flex w-full items-center gap-4 rounded-3xl p-3 text-left transition ${
                            isDone ? "bg-sage/60" : "bg-white hover:bg-white/60"
                          }`}
                        >
                          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-cream">
                            <Blob tone={p.tone} shape={p.shape} blur={8} className="absolute inset-0 h-full w-full" />
                          </span>
                          <span className="flex-1">
                            <span className={`block ${isDone ? "text-muted line-through" : ""}`}>{t.pillars.items[p.id].ritual}</span>
                            <span className="text-xs text-muted">
                              {t.pillars.items[p.id].name} · {p.minutes} min
                            </span>
                          </span>
                          <span
                            className={`grid h-7 w-7 place-items-center rounded-full border text-xs ${
                              isDone ? "border-ink bg-ink text-cream" : "border-muted/40"
                            }`}
                          >
                            {isDone ? "✓" : ""}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Focus card */}
              <section className="relative min-h-[320px] overflow-hidden rounded-4xl bg-gradient-to-b from-blush to-peach p-6">
                <Blob
                  tone={plan.focus[0].tone}
                  shape="lotus"
                  blur={7}
                  className="absolute inset-x-0 top-8 mx-auto h-60 w-60 animate-breathe"
                />
                <p className="relative text-sm">{t.appHome.score}</p>
                <div className="absolute inset-x-0 bottom-6 text-center">
                  <p className="text-6xl">{Math.min(99, plan.softScore + done.length * 2)}</p>
                  <p className="text-xs text-ink/60">{fmt(t.appHome.scoreMeta, { value: done.length * 2, goal: plan.potential })}</p>
                </div>
              </section>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatCard label={t.app.calm} value="23" unit="min">
                <Bars values={[30, 45, 25, 60, 40, 70, 90, 55, 65, 80]} />
              </StatCard>
              <StatCard label={t.app.sleep} value="84" unit="/100">
                <Wave color="text-lilac" />
              </StatCard>
              <StatCard label={t.appHome.energy} value="76" unit="%">
                <Wave />
              </StatCard>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <RhythmGauge value={3.8} />
              </div>
            </div>

            <h2 className="mt-12 text-2xl">{t.appHome.programs}</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <ProgramCard title={t.app.programs.morning} progress="3 / 5" tone="rose" shape="lotus" />
              <ProgramCard title={t.app.programs.rest} progress="1 / 5" tone="lilac" shape="wave" />
              <ProgramCard title={t.app.programs.strength} progress="0 / 5" tone="sage" shape="peak" />
              <ProgramCard title={t.app.programs.balance} progress={t.app.opensSoon} tone="peach" shape="orb" locked />
              <ProgramCard title={t.app.programs.radiant} progress={t.app.opensSoon} tone="butter" shape="peak" locked />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
