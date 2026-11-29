import { useState } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { Logo } from "@/components/ui/Logo";
import { Blob } from "@/components/ui/Blob";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { StatCard, Bars, Wave } from "@/components/dashboard/StatCard";
import { ProgramCard } from "@/components/dashboard/ProgramCard";
import { RhythmGauge } from "@/components/dashboard/RhythmGauge";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { PdfCover } from "@/components/ui/PdfCover";
import { UpsellSheet } from "@/components/app/UpsellSheet";
import { SoftAI } from "@/components/app/SoftAI";
import { UPSELLS, type UpsellId } from "@/data/plans";
import { buildPlan } from "@/lib/plan";
import { GlowRing } from "@/components/dashboard/GlowRing";
import { DropDot } from "@/components/ui/Icon";
import { fmt, useI18n } from "@/i18n";

const TAB_ICONS = [
  "M4 11.5L12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z", // today
  "M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z", // programs
  "M5 18l4-5 3 3 6-8", // progress
  "M5 6.5h14v9H10l-4 3v-3H5z", // ai
];

/** Member area — mobile-first, app-like (bottom tab bar on phones). ~70% of the routine is face. */
export default function AppHome() {
  const { t, money } = useI18n();
  const { state } = useFunnel();
  const plan = buildPlan(state.answers);
  const [done, setDone] = useState<string[]>([]);
  const [tab, setTab] = useState(0);
  const [sheet, setSheet] = useState<UpsellId | null>(null);
  const TABS = t.app.tabs;

  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const progress = Math.round((done.length / plan.focus.length) * 100);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.appHome.morning : hour < 18 ? t.appHome.afternoon : t.appHome.evening;
  const owns = (id: UpsellId) => state.owned.includes(id);

  return (
    <div className="min-h-[100svh] bg-shell/70 pb-[calc(88px+env(safe-area-inset-bottom,0px))] sm:pb-10">
      <header className="sticky top-0 z-20 border-b border-line bg-cream/85 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl">
        <div className="container-soft flex items-center justify-between py-3 sm:py-4">
          <Logo to={null} size="sm" />
          <nav className="hidden gap-1 rounded-full bg-white/70 p-1 text-sm sm:flex">
            {TABS.map((tb, i) => (
              <button key={tb} onClick={() => setTab(i)} className={`rounded-full px-4 py-1.5 transition ${tab === i ? "bg-ink text-cream" : "text-muted hover:text-ink"}`}>
                {tb}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blush text-sm">{(state.name || "S").charAt(0).toUpperCase()}</span>
          </div>
        </div>
      </header>

      <main className="container-soft py-6 sm:py-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-muted">{greeting}</p>
            <h1 className="text-4xl sm:text-5xl">{state.name || t.appHome.welcome}</h1>
          </div>
          <span className="pill w-fit">{t.appHome.day}</span>
        </div>

        {tab === 0 && (
          <div key="today" className="stagger">
            <div className="mt-6">
              <DayStrip />
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
              <section className="card p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl">{t.appHome.rituals}</h2>
                  <span className="text-sm text-muted">{fmt(t.appHome.done, { value: progress })}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-line">
                  <div className="h-full rounded-full bg-gradient-to-r from-lilac to-rose transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
                <ul className="mt-5 space-y-3">
                  {plan.focus.map((p) => {
                    const isDone = done.includes(p.id);
                    const copy = t.pillars.items[p.id];
                    return (
                      <li key={p.id}>
                        <button
                          onClick={() => toggle(p.id)}
                          className={`flex w-full items-center gap-4 rounded-3xl p-3 text-left transition active:scale-[.99] ${isDone ? "bg-sage/60" : "bg-white hover:bg-white/60"}`}
                        >
                          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-cream">
                            <Blob tone={p.tone} shape={p.shape} blur={6} className="absolute inset-0 h-full w-full" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className={`block ${isDone ? "text-muted line-through" : ""}`}>{copy.ritual}</span>
                            <span className="text-xs text-muted">
                              <span className={`mr-1.5 rounded-full px-1.5 py-0.5 ${p.skin ? "bg-blush" : "bg-sage"}`}>{p.skin ? t.pillars.skinTag : t.pillars.bodyTag}</span>
                              {p.minutes} min
                            </span>
                            {!p.skin && (
                              <span className="mt-1 block text-xs text-ink/70">
                                {t.appHome.why} {copy.why}
                              </span>
                            )}
                          </span>
                          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs ${isDone ? "border-ink bg-ink text-cream" : "border-muted/40"}`}>{isDone ? "✓" : ""}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-4xl bg-gradient-to-b from-blush to-peach p-6">
                <GlowRing value={Math.min(99, plan.softScore + done.length * 2)} label={t.appHome.score} />
                <p className="mt-3 text-xs text-ink/70">{fmt(t.appHome.scoreMeta, { value: done.length * 2, goal: plan.potential })}</p>
                <div className="mt-5 flex items-center gap-2 text-xs text-ink/70">
                  <span>{t.appHome.streak}</span>
                  {[true, true, true, done.length === plan.focus.length, false, false, false].map((d, i) => (
                    <DropDot key={i} done={d} className="h-4 w-4" />
                  ))}
                </div>
              </section>
            </div>

            {/* In-app upsell banner */}
            {!owns("sculpt") && (
              <button
                onClick={() => setSheet("sculpt")}
                className="group relative mt-5 flex w-full items-center gap-4 overflow-hidden rounded-4xl bg-ink p-5 text-left text-cream transition active:scale-[.99]"
              >
                <Blob tone="sage" shape="peak" blur={6} className="absolute -right-6 -top-6 h-36 w-36 opacity-80 transition-transform duration-700 group-hover:scale-110" />
                <span className="relative min-w-0 flex-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-cream/60">{t.upsells.eyebrow}</span>
                  <span className="mt-1 block text-xl">{t.upsells.sculpt.name}</span>
                  <span className="mt-1 block text-sm text-cream/70">{t.upsells.sculpt.text}</span>
                </span>
                <span className="relative shrink-0 rounded-full bg-cream px-4 py-2 text-sm text-ink">{money(UPSELLS.sculpt.price)}</span>
              </button>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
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
          </div>
        )}

        {tab === 1 && (
          <div key="programs" className="stagger mt-6">
            <h2 className="text-2xl">{t.appHome.programs}</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              <ProgramCard title={t.app.programs.glowFace} progress="3 / 5" tone="rose" shape="lotus" />
              <ProgramCard title={t.app.programs.dePuff} progress="1 / 5" tone="peach" shape="orb" />
              <ProgramCard title={t.app.programs.pilates} progress="0 / 5" tone="sage" shape="peak" />
              <ProgramCard title={t.app.programs.release} progress="0 / 5" tone="lilac" shape="wave" />
              <button onClick={() => setSheet("sculpt")} className="text-left">
                <ProgramCard title={t.app.programs.sculpt} progress={owns("sculpt") ? "0 / 21" : `${t.app.locked} · ${money(UPSELLS.sculpt.price)}`} tone="butter" shape="peak" locked={!owns("sculpt")} />
              </button>
            </div>

            {!owns("map") && (
              <button onClick={() => setSheet("map")} className="card mt-5 flex w-full items-center gap-4 p-4 text-left transition active:scale-[.99]">
                <PdfCover title={t.upsells.map.name} className="w-14 self-start" />
                <span className="min-w-0 flex-1">
                  <span className="text-xs uppercase tracking-[0.18em] text-muted">{t.upsells.eyebrow}</span>
                  <span className="block text-lg leading-snug">{t.upsells.map.name}</span>
                  <span className="block text-sm text-muted">{t.upsells.map.text}</span>
                </span>
                <span className="shrink-0 rounded-full bg-ink px-3.5 py-2 text-sm text-cream">{money(UPSELLS.map.price)}</span>
              </button>
            )}
          </div>
        )}

        {tab === 2 && <div className="card mt-6 p-10 text-center text-muted">{fmt(t.appHome.soon, { tab: TABS[2] })} ✨</div>}

        {tab === 3 && (
          <div className="mt-6">
            <SoftAI />
          </div>
        )}
      </main>

      {/* iPhone-style bottom tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream/90 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl sm:hidden">
        <div className="grid grid-cols-4">
          {TABS.map((tb, i) => (
            <button key={tb} onClick={() => setTab(i)} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] transition ${tab === i ? "text-ink" : "text-muted"}`}>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={tab === i ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={TAB_ICONS[i]} />
              </svg>
              {tb}
            </button>
          ))}
        </div>
      </nav>

      <UpsellSheet id={sheet} onClose={() => setSheet(null)} />
    </div>
  );
}
