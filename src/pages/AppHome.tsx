import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Media";
import { Button, Arrow } from "@/components/ui/Button";
import { PdfCover } from "@/components/ui/PdfCover";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { UpsellSheet } from "@/components/app/UpsellSheet";
import { SoftAI } from "@/components/app/SoftAI";
import { RoutinePlayer } from "@/components/app/RoutinePlayer";
import { ProgramSheet } from "@/components/app/ProgramSheet";
import { InstallSheet } from "@/components/app/InstallSheet";
import { ProgressTab } from "@/components/app/ProgressTab";
import { Tour } from "@/components/app/Tour";
import { PrepSheet } from "@/components/app/PrepSheet";
import { DayPhotoSheet, type DayPhotoInfo } from "@/components/app/DayPhotoSheet";
import { NotificationsSheet } from "@/components/app/NotificationsSheet";
import { AccountSheet, type AccountView } from "@/components/app/AccountSheet";
import { Sheet } from "@/components/app/Sheet";
import { UPSELLS, TRIAL_PRICE, type UpsellId } from "@/data/plans";
import { PROGRAMS, ROUTINES, routineMinutes, stepPhoto, type ProgramId, type Routine } from "@/data/routines";
import { useMember } from "@/lib/app";
import { useNotificationEngine } from "@/lib/notify";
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
/** In the free preview only this routine can be played. */
const DEMO_ROUTINE = "face-wake";

/**
 * Member area, mobile first. `demo` = free 4 minute preview from the offer page (most things locked).
 */
export default function AppHome({ demo = false, topBar }: { demo?: boolean; topBar?: ReactNode }) {
  const { t, money } = useI18n();
  const m = useMember();
  const [tab, setTab] = useState(0);
  const [sheet, setSheet] = useState<UpsellId | null>(null);
  const [program, setProgram] = useState<ProgramId | null>(null);
  const [prep, setPrep] = useState<{ kind: "face" | "body" | "calm"; routine: Routine; program: ProgramId | null } | null>(null);
  const [playing, setPlaying] = useState<{ routine: Routine; program: ProgramId | null } | null>(null);
  const [dayPhoto, setDayPhoto] = useState<DayPhotoInfo>(null);
  const [finishedDay, setFinishedDay] = useState<DayPhotoInfo>(null);
  const [install, setInstall] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [account, setAccount] = useState<AccountView>(null);
  const [locked, setLocked] = useState(false);
  const [tour, setTour] = useState(!demo && !m.state.onboarded);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<Cat>("all");
  const TABS = t.app.tabs;
  const H = t.home2;
  const owns = (id: UpsellId) => m.state.owned.includes(id);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.appHome.morning : hour < 18 ? t.appHome.afternoon : t.appHome.evening;
  const unread = m.state.notifications.filter((n) => !n.read).length;

  useNotificationEngine(m, !demo);
  useEffect(() => {
    if (!m.state.memberSince && !demo) m.update({ memberSince: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestNotify = async () => {
    try {
      if (!("Notification" in window)) return false;
      const p = await Notification.requestPermission();
      const ok = p === "granted";
      m.update((s) => ({ settings: { ...s.settings, notify: ok } }));
      return ok;
    } catch {
      return false;
    }
  };

  const guard = (fn: () => void) => () => (demo ? setLocked(true) : fn());

  /** Starts a routine: program context shows the prep checklist first. */
  const start = (r: Routine, pid: ProgramId | null = null) => {
    if (demo && r.id !== DEMO_ROUTINE) return setLocked(true);
    setProgram(null);
    const kind = r.skin ? "face" : r.pillar === "pilates" ? "body" : "calm";
    setPrep({ kind, routine: r, program: pid });
  };
  const onFinish = (r: Routine) => {
    m.markDone(r.id);
    const pid = playing?.program;
    if (pid && !demo) {
      const p = PROGRAMS.find((x) => x.id === pid)!;
      const n = m.markProgramDay(pid);
      setFinishedDay({ programName: t.programs[pid].name, day: n, total: p.days });
    } else setFinishedDay(null);
  };

  const nextUp = m.plan.find((r) => !m.isDone(r.id));
  const q = query.trim().toLowerCase();
  const filtered = ROUTINES.filter((r) => (cat === "all" || catOf(r) === cat) && (!q || t.routines[r.id].title.toLowerCase().includes(q)));
  const tip = H.tips[new Date().getDate() % H.tips.length];
  const checkedIn = m.state.checkins.some((c) => c.date === new Date().toISOString().slice(0, 10));
  const pct = m.plan.length ? m.doneToday / m.plan.length : 0;

  const RoutineRow = ({ r }: { r: Routine }) => {
    const done = m.isDone(r.id);
    const lockedRow = demo && r.id !== DEMO_ROUTINE;
    return (
      <button onClick={() => start(r)} className={`flex w-full items-center gap-3 rounded-3xl p-2.5 text-left transition active:scale-[.99] ${done ? "bg-[#EAF4EE]" : "bg-white"}`}>
        <span className="relative shrink-0">
          <Photo file={stepPhoto(r.id, 1)} ratio="1:1" tone={r.tone} bare className={`h-16 w-16 rounded-2xl ${lockedRow ? "opacity-60" : ""}`} />
          {lockedRow && <span className="absolute inset-0 grid place-items-center text-lg">🔒</span>}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block text-[15px] ${done ? "text-muted line-through" : ""}`}>{t.routines[r.id].title}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <span className={`rounded-full px-1.5 py-0.5 ${r.skin ? "bg-blush" : "bg-sage"}`}>{r.skin ? t.pillars.skinTag : t.pillars.bodyTag}</span>
            {routineMinutes(r)} min · {fmt(t.programsUi.photoSteps, { n: r.seconds.length })}
          </span>
        </span>
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs ${done ? "bg-ink text-cream" : "bg-[#EEE8FB] text-ink"}`}>{done ? "✓" : "▶"}</span>
      </button>
    );
  };

  const ProgramCover = ({ id, compact = false }: { id: ProgramId; compact?: boolean }) => {
    const p = PROGRAMS.find((x) => x.id === id)!;
    const isLocked = demo || (!!p.upsell && !owns(p.upsell));
    const days = m.state.programDays[id]?.length ?? 0;
    return (
      <button
        onClick={() => (demo ? setLocked(true) : setProgram(id))}
        className={`group relative block overflow-hidden rounded-[1.75rem] text-left shadow-sm transition active:scale-[.99] ${compact ? "aspect-[4/5] w-[64%] shrink-0 snap-start sm:w-[230px]" : "aspect-[4/5] w-full"}`}
      >
        <Photo file={stepPhoto(p.routines[0], 1)} ratio="4:5" tone="rose" bare className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px]">{t.appHome.cats[p.category]}</span>
        {isLocked && <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] text-cream">🔒{p.upsell && !demo ? ` ${money(UPSELLS.sculpt.price)}` : ""}</span>}
        <span className="absolute inset-x-4 bottom-4 text-cream">
          <span className="block font-display text-[1.45rem] leading-tight">{t.programs[id].name}</span>
          <span className="mt-1 block text-xs text-cream/80">{fmt(H.dayOf, { n: Math.min(days + 1, p.days), total: p.days })}</span>
          <span className="mt-2 block h-1.5 rounded-full bg-white/25">
            <span className="block h-full rounded-full bg-glow" style={{ width: `${(days / p.days) * 100}%` }} />
          </span>
        </span>
      </button>
    );
  };

  return (
    <div className={`min-h-[100svh] bg-[#F4F1FB] pb-[calc(88px+env(safe-area-inset-bottom,0px))] sm:pb-10 ${topBar ? "pt-[calc(44px+env(safe-area-inset-top,0px))]" : ""}`}>
      {topBar}
      <header className={`sticky z-20 bg-[#F4F1FB]/90 backdrop-blur-xl ${topBar ? "top-[calc(44px+env(safe-area-inset-top,0px))]" : "top-0 pt-[env(safe-area-inset-top,0px)]"}`}>
        <div className="container-soft flex items-center justify-between py-3 sm:py-4">
          <Logo to={null} size="sm" />
          <nav className="hidden gap-1 rounded-full bg-white p-1 text-sm shadow-sm sm:flex">
            {TABS.map((tb, i) => (
              <button key={tb} onClick={() => (demo && i > 0 ? setLocked(true) : setTab(i))} className={`rounded-full px-4 py-1.5 transition ${tab === i ? "bg-ink text-cream" : "text-muted hover:text-ink"}`}>
                {tb}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={guard(() => setNotifOpen(true))} className="relative grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm" aria-label={t.notif.title}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" strokeLinejoin="round" />
              </svg>
              {unread > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-[10px] font-semibold text-ink">{unread}</span>}
            </button>
            <button onClick={guard(() => setAccount("menu"))} className="grid h-10 w-10 place-items-center rounded-full bg-[#9D88D8] text-sm text-white" aria-label={t.menu.profile}>
              {(m.state.name || "S").charAt(0).toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      <main className="container-soft pt-2 sm:pt-6">
        {tab === 0 && (
          <div key="home" className="stagger space-y-5">
            {/* Greeting */}
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-sm text-muted">{greeting}</p>
                <h1 className="text-[2.2rem] leading-tight sm:text-5xl">{m.state.name || t.appHome.welcome}</h1>
              </div>
              <div className="flex shrink-0 gap-1.5 text-xs">
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">🔥 {m.streak}</span>
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">{fmt(H.level, { n: m.level.level })}</span>
              </div>
            </div>

            {/* Today */}
            <section className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#E3DBF5_0%,#F6D9E2_60%,#FBE3D2_100%)] p-5 sm:p-7">
              <div className="flex items-center gap-5">
                <div className="relative h-24 w-24 shrink-0">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="9" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#1F1A24" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${pct * 264} 264`} className="transition-all duration-700" />
                  </svg>
                  <span className="absolute inset-0 grid place-items-center text-center">
                    <span className="font-display text-2xl leading-none">{m.doneToday}/{m.plan.length}</span>
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/60">{H.todayEyebrow}</p>
                  <h2 className="mt-1 text-2xl leading-tight">{fmt(H.todayTitle, { n: m.result.minutes })}</h2>
                  <p className="mt-1 text-sm text-ink/70">{nextUp ? fmt(H.routinesLeft, { n: m.plan.length - m.doneToday, total: m.plan.length }) : H.allDoneText}</p>
                </div>
              </div>
              {nextUp ? (
                <Button className="mt-5 w-full" onClick={() => start(nextUp)}>
                  {m.doneToday === 0 ? H.start : fmt(H.continue, { name: t.routines[nextUp.id].title })} <Arrow />
                </Button>
              ) : (
                <p className="mt-5 rounded-2xl bg-white/70 p-4 text-center text-[15px]">{H.allDone}</p>
              )}
              <div className="mt-4 space-y-2">
                {m.plan.map((r) => (
                  <RoutineRow key={r.id} r={r} />
                ))}
              </div>
            </section>

            <DayStrip />

            {/* Programs */}
            <section>
              <div className="flex items-end justify-between">
                <h2 className="text-2xl">{H.programs}</h2>
                <button onClick={() => (demo ? setLocked(true) : setTab(1))} className="text-sm text-muted">{t.appHome.seeAll}</button>
              </div>
              <div className="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
                {PROGRAMS.filter((p) => !p.upsell).map((p) => (
                  <ProgramCover key={p.id} id={p.id} compact />
                ))}
              </div>
            </section>

            {/* Check in + tip + AI */}
            <div className="grid gap-3 sm:grid-cols-2">
              {!checkedIn && (
                <button onClick={() => (demo ? setLocked(true) : setTab(2))} className="flex items-center gap-4 rounded-[1.75rem] bg-white p-4 text-left shadow-sm">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#EEE8FB] text-2xl">🫧</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px]">{H.checkinTitle}</span>
                    <span className="block text-xs text-muted">{H.checkinCta}</span>
                  </span>
                  <span className="text-muted">›</span>
                </button>
              )}
              <div className="rounded-[1.75rem] bg-ink p-5 text-cream">
                <p className="text-xs uppercase tracking-[0.18em] text-cream/60">💡 {H.tipTitle}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{tip}</p>
              </div>
              <button onClick={() => (demo ? setLocked(true) : setTab(3))} className="flex items-center gap-4 rounded-[1.75rem] bg-white p-4 text-left shadow-sm">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#B7A6E3,#E4A3B4)] text-2xl">💬</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px]">{H.askAi}</span>
                  <span className="block text-xs text-muted">{H.askAiText}</span>
                </span>
                <span className="text-muted">›</span>
              </button>
            </div>

            {/* Recommended */}
            <section>
              <h2 className="text-2xl">{t.appHome.recommended}</h2>
              <div className="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
                {ROUTINES.filter((r) => !m.plan.some((p) => p.id === r.id)).map((r) => {
                  const fav = m.state.favorites.includes(r.id);
                  const lockedR = demo && r.id !== DEMO_ROUTINE;
                  return (
                    <div key={r.id} className="relative w-[46%] shrink-0 snap-start sm:w-[200px]">
                      <button onClick={() => start(r)} className="relative block w-full text-left">
                        <Photo file={stepPhoto(r.id, 1)} ratio="4:5" tone={r.tone} bare className={`aspect-[4/5] w-full rounded-3xl ${lockedR ? "opacity-70" : ""}`} />
                        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px]">{lockedR ? "🔒" : `${routineMinutes(r)} min`}</span>
                      </button>
                      {!demo && (
                        <button onClick={() => m.toggleFav(r.id)} className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full ${fav ? "bg-[#9D88D8] text-white" : "bg-white/90 text-ink"}`} aria-label={t.appHome.favorite} aria-pressed={fav}>
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill={fav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                            <path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z" />
                          </svg>
                        </button>
                      )}
                      <p className="mt-2 px-1 text-[15px] leading-snug">{t.routines[r.id].title}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {!demo && !isStandalone() && (
              <button onClick={() => setInstall(true)} className="flex w-full items-center gap-4 rounded-[1.75rem] bg-white p-4 text-left shadow-sm">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#EEE8FB] text-lg">📲</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px]">{t.install.title}</span>
                  <span className="block text-xs text-muted">{t.install.short}</span>
                </span>
                <span className="text-muted">›</span>
              </button>
            )}
            {!demo && !owns("sculpt") && (
              <button onClick={() => setSheet("sculpt")} className="relative flex w-full items-center gap-4 overflow-hidden rounded-[1.75rem] bg-ink p-5 text-left text-cream transition active:scale-[.99]">
                <span className="min-w-0 flex-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-cream/60">{t.upsells.eyebrow}</span>
                  <span className="mt-1 block text-xl">{t.upsells.sculpt.name}</span>
                  <span className="mt-1 block text-sm text-cream/70">{t.upsells.sculpt.text}</span>
                </span>
                <span className="shrink-0 rounded-full bg-cream px-4 py-2 text-sm text-ink">{money(UPSELLS.sculpt.price)}</span>
              </button>
            )}
          </div>
        )}

        {tab === 1 && (
          <div key="programs" className="stagger">
            <h1 className="text-[2.3rem] leading-tight sm:text-5xl">{t.appHome.programs}</h1>
            <p className="mt-1 text-muted">{t.appHome.programsText}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PROGRAMS.map((p) => (
                <ProgramCover key={p.id} id={p.id} />
              ))}
            </div>

            <label className="mt-8 flex items-center gap-3 rounded-full bg-white px-5 py-3.5 shadow-sm">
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
            <p className="mt-4 text-sm text-muted">{fmt(t.appHome.results, { n: filtered.length })}</p>
            <div className="mt-2 space-y-2.5">
              {filtered.map((r) => (
                <RoutineRow key={r.id} r={r} />
              ))}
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
            <button key={tb} onClick={() => (demo && i > 0 ? setLocked(true) : setTab(i))} className={`relative flex flex-col items-center gap-1 py-2.5 text-[11px] transition ${tab === i ? "text-[#7E68C8]" : "text-muted"}`}>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={tab === i ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={TAB_ICONS[i]} />
              </svg>
              {tb}
              {demo && i > 0 && <span className="absolute right-[26%] top-1.5 text-[9px]">🔒</span>}
            </button>
          ))}
        </div>
      </nav>

      <PrepSheet
        kind={prep?.kind ?? null}
        onClose={() => setPrep(null)}
        onReady={() => {
          if (prep) setPlaying({ routine: prep.routine, program: prep.program });
          setPrep(null);
        }}
      />
      <RoutinePlayer
        routine={playing?.routine ?? null}
        sound={m.state.settings.sound}
        onClose={() => {
          setPlaying(null);
          setFinishedDay(null);
        }}
        onFinish={onFinish}
        extra={
          finishedDay ? (
            <Button variant="glow" className="mt-8 w-full" onClick={() => { setDayPhoto(finishedDay); setPlaying(null); setFinishedDay(null); }}>
              📸 {t.dayPhoto.take}
            </Button>
          ) : demo ? (
            <Button variant="glow" className="mt-8 w-full" to="/checkout">{t.downsell.previewCta} · {money(TRIAL_PRICE)}</Button>
          ) : undefined
        }
      />
      <ProgramSheet
        id={program}
        locked={!!program && !!PROGRAMS.find((p) => p.id === program)?.upsell && !owns("sculpt")}
        onClose={() => setProgram(null)}
        onStart={(r) => start(r, program)}
        onUnlock={() => {
          setProgram(null);
          setSheet("sculpt");
        }}
      />
      <DayPhotoSheet info={dayPhoto} onClose={() => setDayPhoto(null)} onSaved={() => m.update((s) => ({ photos: s.photos + 1 }))} />
      <UpsellSheet id={sheet} onClose={() => setSheet(null)} />
      <InstallSheet open={install} onClose={() => setInstall(false)} />
      <NotificationsSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
      <AccountSheet view={account} setView={setAccount} onInstall={() => setInstall(true)} onNotifications={() => setNotifOpen(true)} onTour={() => setTour(true)} onRequestNotify={requestNotify} />
      <Sheet open={locked} onClose={() => setLocked(false)} label={t.downsell.locked}>
        <div className="p-6 text-center">
          <p className="text-4xl">🔒</p>
          <h2 className="mt-3 text-2xl">{t.downsell.locked}</h2>
          <p className="mx-auto mt-2 max-w-xs text-sm text-muted">{t.downsell.lockedText}</p>
          <Button variant="glow" className="mt-6 w-full" to={demo ? "/checkout" : "/offer"}>{t.downsell.previewCta} · {money(TRIAL_PRICE)}</Button>
          <button onClick={() => setLocked(false)} className="mt-2 w-full py-2 text-sm text-muted">{t.upsells.close}</button>
        </div>
      </Sheet>
      {tour && (
        <Tour
          notify={m.state.settings.notify}
          onNotify={requestNotify}
          onInstall={() => setInstall(true)}
          onDone={() => {
            setTour(false);
            m.update({ onboarded: true });
          }}
        />
      )}
    </div>
  );
}
