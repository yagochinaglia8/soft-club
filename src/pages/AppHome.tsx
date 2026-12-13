import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Media";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { PdfCover } from "@/components/ui/PdfCover";
import { DropDot } from "@/components/ui/Icon";
import { GlowRing } from "@/components/dashboard/GlowRing";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { UpsellSheet } from "@/components/app/UpsellSheet";
import { SoftAI } from "@/components/app/SoftAI";
import { RoutinePlayer } from "@/components/app/RoutinePlayer";
import { ProgramSheet } from "@/components/app/ProgramSheet";
import { InstallSheet } from "@/components/app/InstallSheet";
import { ProgressTab } from "@/components/app/ProgressTab";
import { UPSELLS, type UpsellId } from "@/data/plans";
import { PROGRAMS, ROUTINES, routineMinutes, stepPhoto, type ProgramId, type Routine } from "@/data/routines";
import { useMember } from "@/lib/app";
import { isStandalone } from "@/lib/install";
import { fmt, useI18n } from "@/i18n";

const TAB_ICONS = [
  "M4 11.5L12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z",
  "M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z",
  "M5 18l4-5 3 3 6-8",
  "M5 6.5h14v9H10l-4 3v-3H5z",
];
type Cat = "all" | "face" | "body" | "calm";
const CATS: Cat[] = ["all", "face", "body", "calm"];
const catOf = (r: Routine): Cat => (r.skin ? "face" : r.pillar === "pilates" ? "body" : "calm");

/**
 * Member area, mobile-first (bottom tab bar on phones).
 * Style: soft lavender canvas, white rounded cards, photo cards, purple accent.
 * ~70% of the daily plan is face; routines are real photos, step by step.
 */
export default function AppHome() {
  const { t, money } = useI18n();
  const m = useMember();
  const [tab, setTab] = useState(0);
  const [sheet, setSheet] = useState<UpsellId | null>(null);
  const [program, setProgram] = useState<ProgramId | null>(null);
  const [playing, setPlaying] = useState<Routine | null>(null);
  const [install, setInstall] = useState(false);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<Cat>("all");
  const TABS = t.app.tabs;
  const owns = (id: UpsellId) => m.state.owned.includes(id);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.appHome.morning : hour < 18 ? t.appHome.afternoon : t.appHome.evening;

  const current = PROGRAMS[0];
  const currentDone = current.routines.filter((id) => m.isDone(id)).length;
  const q = query.trim().toLowerCase();
  const filtered = ROUTINES.filter((r) => (cat === "all" || catOf(r) === cat) && (!q || t.routines[r.id].title.toLowerCase().includes(q)));

  const start = (r: Routine) => {
    setProgram(null);
    setPlaying(r);
  };

  const RoutineRow = ({ r }: { r: Routine }) => {
    const done = m.isDone(r.id);
    return (
      <button onClick={() => start(r)} className={`flex w-full items-center gap-3 rounded-3xl p-2.5 text-left transition active:scale-[.99] ${done ? "bg-[#EAF4EE]" : "bg-white"}`}>
        <Photo file={stepPhoto(r.id, 1)} ratio="1:1" tone={r.tone} bare className="h-16 w-16 shrink-0 rounded-2xl" />
        <span className="min-w-0 flex-1">
          <span className={`block text-[15px] ${done ? "text-muted line-through" : ""}`}>{t.routines[r.id].title}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <span className={`rounded-full px-1.5 py-0.5 ${r.skin ? "bg-blush" : "bg-sage"}`}>{r.skin ? t.pillars.skinTag : t.pillars.bodyTag}</span>
            {routineMinutes(r)} min · {fmt(t.programsUi.photoSteps, { n: r.seconds.length })}
          </span>
          {!r.skin && <span className="mt-1 block text-xs text-ink/70">{t.appHome.why} {t.pillars.items[r.pillar].why}</span>}
        </span>
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs ${done ? "bg-ink text-cream" : "bg-[#EEE8FB] text-ink"}`}>{done ? "✓" : "▶"}</span>
      </button>
    );
  };

  return (
    <div className="min-h-[100svh] bg-[#F4F1FB] pb-[calc(88px+env(safe-area-inset-bottom,0px))] sm:pb-10">
      <header className="sticky top-0 z-20 bg-[#F4F1FB]/90 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl">
        <div className="container-soft flex items-center justify-between py-3 sm:py-4">
          <Logo to={null} size="sm" />
          <nav className="hidden gap-1 rounded-full bg-white p-1 text-sm shadow-sm sm:flex">
            {TABS.map((tb, i) => (
              <button key={tb} onClick={() => setTab(i)} className={`rounded-full px-4 py-1.5 transition ${tab === i ? "bg-ink text-cream" : "text-muted hover:text-ink"}`}>
                {tb}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#9D88D8] text-sm text-white">{(m.state.name || "S").charAt(0).toUpperCase()}</span>
          </div>
        </div>
      </header>

      <main className="container-soft pt-2 sm:pt-6">
        {tab === 0 && (
          <div key="home" className="stagger">
            <p className="text-sm text-muted">{greeting}</p>
            <h1 className="text-[2.3rem] leading-tight sm:text-5xl">{m.state.name || t.appHome.welcome}</h1>

            {/* Search + chips */}
            <label className="mt-5 flex items-center gap-3 rounded-full bg-white px-5 py-3.5 shadow-sm">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-muted" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
              <input id="app-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.appHome.search} className="min-w-0 flex-1 bg-transparent text-base outline-none" />
            </label>
            <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
              {CATS.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${cat === c ? "bg-ink text-cream" : "bg-white text-ink"}`}>
                  {t.appHome.cats[c]}
                </button>
              ))}
            </div>

            {(q || cat !== "all") && (
              <section className="mt-5">
                <p className="text-sm text-muted">{fmt(t.appHome.results, { n: filtered.length })}</p>
                <div className="mt-3 space-y-2.5">
                  {filtered.map((r) => (
                    <RoutineRow key={r.id} r={r} />
                  ))}
                </div>
              </section>
            )}

            {!q && cat === "all" && (
              <>
                {/* Current program */}
                <section className="mt-5 overflow-hidden rounded-[2rem] bg-white shadow-sm">
                  <div className="relative">
                    <Photo file={stepPhoto(current.routines[0], 2)} ratio="16:9" tone="rose" className="aspect-[16/9] w-full" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs">{t.appHome.current}</span>
                  </div>
                  <div className="flex items-center gap-4 p-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-xl">{t.programs[current.id].name}</p>
                      <p className="text-sm text-muted">{fmt(t.appHome.currentMeta, { done: currentDone, total: current.routines.length })}</p>
                      <div className="mt-2 h-1.5 rounded-full bg-[#EEE8FB]">
                        <div className="h-full rounded-full bg-[#9D88D8] transition-all" style={{ width: `${(currentDone / current.routines.length) * 100}%` }} />
                      </div>
                    </div>
                    <button onClick={() => setProgram(current.id)} className="shrink-0 rounded-full bg-ink px-5 py-3 text-sm text-cream">
                      {t.appHome.continue}
                    </button>
                  </div>
                </section>

                {/* Today's plan + glow */}
                <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
                  <section className="rounded-[2rem] bg-white/60 p-4 sm:p-5">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-2xl">{t.appHome.rituals}</h2>
                      <span className="text-sm text-muted">{fmt(t.appHome.done, { value: Math.round((m.doneToday / m.plan.length) * 100) })}</span>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {m.plan.map((r) => (
                        <RoutineRow key={r.id} r={r} />
                      ))}
                    </div>
                  </section>

                  <section className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#E3DBF5,#FBE3EA)] p-6">
                    <GlowRing value={m.glow} label={t.appHome.score} />
                    <p className="mt-3 text-xs text-ink/70">{fmt(t.appHome.scoreMeta, { value: m.glow - m.result.score, goal: m.result.potential })}</p>
                    <div className="mt-5 flex items-center gap-2 text-xs text-ink/70">
                      <span>{fmt(t.appHome.streakDays, { n: m.streak })}</span>
                      {Array.from({ length: 7 }, (_, i) => {
                        const day = new Date(Date.now() - (6 - i) * 86400000).toISOString().slice(0, 10);
                        return <DropDot key={day} done={m.activeDays.has(day)} className="h-4 w-4" />;
                      })}
                    </div>
                  </section>
                </div>

                <div className="mt-5">
                  <DayStrip />
                </div>

                {/* Recommended */}
                <section className="mt-7">
                  <div className="flex items-end justify-between">
                    <h2 className="text-2xl">{t.appHome.recommended}</h2>
                    <button onClick={() => setTab(1)} className="text-sm text-muted">
                      {t.appHome.seeAll}
                    </button>
                  </div>
                  <div className="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
                    {ROUTINES.filter((r) => !m.plan.some((p) => p.id === r.id)).map((r) => {
                      const fav = m.state.favorites.includes(r.id);
                      return (
                        <div key={r.id} className="relative w-[58%] shrink-0 snap-start sm:w-[220px]">
                          <button onClick={() => start(r)} className="relative block w-full text-left">
                            <Photo file={stepPhoto(r.id, 1)} ratio="4:5" tone={r.tone} bare className="aspect-[4/5] w-full rounded-3xl" />
                            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px]">{routineMinutes(r)} min</span>
                          </button>
                          <button onClick={() => m.toggleFav(r.id)} className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full ${fav ? "bg-[#9D88D8] text-white" : "bg-white/90 text-ink"}`} aria-label={t.appHome.favorite} aria-pressed={fav}>
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill={fav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                              <path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z" />
                            </svg>
                          </button>
                          <p className="mt-2 px-1 text-[15px] leading-snug">{t.routines[r.id].title}</p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Install + upsell */}
                {!isStandalone() && (
                  <button onClick={() => setInstall(true)} className="mt-5 flex w-full items-center gap-4 rounded-[2rem] bg-white p-4 text-left shadow-sm">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#EEE8FB] text-lg">📲</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px]">{t.install.title}</span>
                      <span className="block text-xs text-muted">{t.install.short}</span>
                    </span>
                    <span className="text-muted">›</span>
                  </button>
                )}
                {!owns("sculpt") && (
                  <button onClick={() => setSheet("sculpt")} className="relative mt-4 flex w-full items-center gap-4 overflow-hidden rounded-[2rem] bg-ink p-5 text-left text-cream transition active:scale-[.99]">
                    <span className="min-w-0 flex-1">
                      <span className="text-xs uppercase tracking-[0.2em] text-cream/60">{t.upsells.eyebrow}</span>
                      <span className="mt-1 block text-xl">{t.upsells.sculpt.name}</span>
                      <span className="mt-1 block text-sm text-cream/70">{t.upsells.sculpt.text}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-cream px-4 py-2 text-sm text-ink">{money(UPSELLS.sculpt.price)}</span>
                  </button>
                )}
              </>
            )}
          </div>
        )}

        {tab === 1 && (
          <div key="programs" className="stagger">
            <h1 className="text-[2.3rem] leading-tight sm:text-5xl">{t.appHome.programs}</h1>
            <p className="mt-1 text-muted">{t.appHome.programsText}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROGRAMS.map((p) => {
                const locked = !!p.upsell && !owns(p.upsell);
                const done = p.routines.filter((id) => m.isDone(id)).length;
                return (
                  <button key={p.id} onClick={() => setProgram(p.id)} className="overflow-hidden rounded-[2rem] bg-white text-left shadow-sm transition active:scale-[.99]">
                    <div className="relative">
                      <Photo file={stepPhoto(p.routines[0], 1)} ratio="16:9" tone={locked ? "butter" : "rose"} bare className={`aspect-[16/10] w-full ${locked ? "opacity-70" : ""}`} />
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px]">{t.appHome.cats[p.category]}</span>
                      {locked && <span className="absolute right-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[11px] text-cream">🔒 {money(UPSELLS.sculpt.price)}</span>}
                    </div>
                    <div className="p-4">
                      <p className="text-lg">{t.programs[p.id].name}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        {fmt(t.programsUi.days, { n: p.days })} · {fmt(t.appHome.currentMeta, { done, total: p.routines.length })}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            {!owns("map") && (
              <button onClick={() => setSheet("map")} className="mt-5 flex w-full items-center gap-4 rounded-[2rem] bg-white p-4 text-left shadow-sm transition active:scale-[.99]">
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

        {tab === 2 && <ProgressTab />}

        {tab === 3 && (
          <div key="ai">
            <SoftAI />
          </div>
        )}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-white bg-white/90 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl sm:hidden">
        <div className="grid grid-cols-4">
          {TABS.map((tb, i) => (
            <button key={tb} onClick={() => setTab(i)} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] transition ${tab === i ? "text-[#7E68C8]" : "text-muted"}`}>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={tab === i ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={TAB_ICONS[i]} />
              </svg>
              {tb}
            </button>
          ))}
        </div>
      </nav>

      <RoutinePlayer routine={playing} onClose={() => setPlaying(null)} onFinish={(r) => m.markDone(r.id)} />
      <ProgramSheet
        id={program}
        locked={!!program && !!PROGRAMS.find((p) => p.id === program)?.upsell && !owns("sculpt")}
        onClose={() => setProgram(null)}
        onStart={start}
        onUnlock={() => {
          setProgram(null);
          setSheet("sculpt");
        }}
      />
      <UpsellSheet id={sheet} onClose={() => setSheet(null)} />
      <InstallSheet open={install} onClose={() => setInstall(false)} />
    </div>
  );
}
