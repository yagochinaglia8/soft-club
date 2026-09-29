import { useState } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { LogoMark } from "@/components/ui/Logo";
import { Blob } from "@/components/ui/Blob";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { StatCard, Bars, Wave } from "@/components/dashboard/StatCard";
import { ProgramCard } from "@/components/dashboard/ProgramCard";
import { RhythmGauge } from "@/components/dashboard/RhythmGauge";
import { buildPlan } from "@/lib/plan";

const TABS = ["Today", "Program", "Progress", "Circle"];

/** Member area — demo of the mini-SaaS experience. */
export default function AppHome() {
  const { state } = useFunnel();
  const plan = buildPlan(state.answers);
  const [done, setDone] = useState<string[]>([]);
  const [tab, setTab] = useState(0);

  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const progress = Math.round((done.length / plan.focus.length) * 100);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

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
          <span className="grid h-9 w-9 place-items-center rounded-full bg-blush text-sm">
            {(state.name || "S").charAt(0).toUpperCase()}
          </span>
        </div>
      </header>

      <main className="container-soft py-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-muted">{greeting}</p>
            <h1 className="text-4xl sm:text-5xl">{state.name || "Welcome"}</h1>
          </div>
          <span className="pill w-fit">Day 3 of your Soft Reset</span>
        </div>

        {tab !== 0 && (
          <div className="card mt-8 p-10 text-center text-muted">
            “{TABS[tab]}” is coming soon in this MVP. ✨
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
                  <h2 className="text-2xl">Today’s rituals</h2>
                  <span className="text-sm text-muted">{progress}% done</span>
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
                            <span className={`block ${isDone ? "text-muted line-through" : ""}`}>{p.ritual}</span>
                            <span className="text-xs text-muted">
                              {p.name} · {p.minutes} min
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
                <p className="relative text-sm">Soft Score</p>
                <div className="absolute inset-x-0 bottom-6 text-center">
                  <p className="text-6xl">{Math.min(99, plan.softScore + done.length * 2)}</p>
                  <p className="text-xs text-ink/60">+{done.length * 2} today · goal {plan.potential}</p>
                </div>
              </section>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatCard label="Calm minutes" value="23" unit="min">
                <Bars values={[30, 45, 25, 60, 40, 70, 90, 55, 65, 80]} />
              </StatCard>
              <StatCard label="Sleep score" value="84" unit="/100">
                <Wave color="text-lilac" />
              </StatCard>
              <StatCard label="Energy" value="76" unit="%">
                <Wave />
              </StatCard>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <RhythmGauge value={3.8} />
              </div>
            </div>

            <h2 className="mt-12 text-2xl">Your programs</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <ProgramCard title="Morning Glow" progress="3 / 5" tone="rose" shape="lotus" />
              <ProgramCard title="Deep Rest" progress="1 / 5" tone="lilac" shape="wave" />
              <ProgramCard title="Soft Strength" progress="0 / 5" tone="sage" shape="peak" />
              <ProgramCard title="Inner Balance" progress="Opens soon" tone="peach" shape="orb" locked />
              <ProgramCard title="Radiant Energy" progress="Opens soon" tone="butter" shape="peak" locked />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
