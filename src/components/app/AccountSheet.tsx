import { useEffect, useState } from "react";
import { Sheet, CloseX } from "./Sheet";
import { Photo } from "@/components/ui/Media";
import { LOCALES, fmt, useI18n, type Locale } from "@/i18n";
import { useMember } from "@/lib/app";
import { listPhotos, clearPhotos, type DayPhoto } from "@/lib/photos";

export type AccountView = "menu" | "profile" | "settings" | null;
const LEAGUE_COLORS = ["#C99A6B", "#B9BCC4", "#E2B64C", "#9FD3D1", "#B7A6E3"];

export function AccountSheet({ view, setView, onInstall, onNotifications, onTour, onRequestNotify }: {
  view: AccountView;
  setView: (v: AccountView) => void;
  onInstall: () => void;
  onNotifications: () => void;
  onTour: () => void;
  onRequestNotify: () => Promise<boolean>;
}) {
  const { t, locale, setLocale } = useI18n();
  const m = useMember();
  const close = () => setView(null);
  const initial = (m.state.name || "S").charAt(0).toUpperCase();

  return (
    <Sheet open={!!view} onClose={close} label={t.menu.profile} wide tone="bg-[#F4F1FB]">
      {view === "menu" && (
        <div className="p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-[#9D88D8] text-2xl text-white">{initial}</span>
            <div className="min-w-0 flex-1">
              <p className="text-xl">{m.state.name || t.appHome.welcome}</p>
              <p className="text-sm text-muted">{fmt(t.home2.level, { n: m.level.level })} · {t.progress2.levels[m.level.index]}</p>
            </div>
            <CloseX onClick={close} label={t.menu.close} />
          </div>
          <ul className="mt-5 overflow-hidden rounded-3xl bg-white">
            {[
              { l: t.menu.profile, i: "👤", f: () => setView("profile") },
              { l: t.menu.settings, i: "⚙️", f: () => setView("settings") },
              { l: t.menu.notifications, i: "🔔", f: () => { close(); onNotifications(); } },
              { l: t.menu.install, i: "📲", f: () => { close(); onInstall(); } },
            ].map((x) => (
              <li key={x.l} className="border-b border-line last:border-0">
                <button onClick={x.f} className="flex w-full items-center gap-3 px-4 py-4 text-left text-[15px]">
                  <span className="text-lg">{x.i}</span>
                  <span className="flex-1">{x.l}</span>
                  <span className="text-muted">›</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {view === "profile" && <Profile onBack={() => setView("menu")} onClose={close} />}
      {view === "settings" && (
        <Settings
          onBack={() => setView("menu")}
          onClose={close}
          locale={locale}
          setLocale={setLocale}
          onTour={() => { close(); onTour(); }}
          onRequestNotify={onRequestNotify}
        />
      )}
    </Sheet>
  );
}

function Header({ title, onBack, onClose }: { title: string; onBack: () => void; onClose: () => void }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-3">
      <button onClick={onBack} className="grid h-9 w-9 place-items-center rounded-full bg-white text-xl shadow-sm" aria-label={t.funnel.back}>‹</button>
      <h2 className="flex-1 text-2xl">{title}</h2>
      <CloseX onClick={onClose} label={t.menu.close} />
    </div>
  );
}

function Profile({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  const { t, locale } = useI18n();
  const m = useMember();
  const [photos, setPhotos] = useState<(DayPhoto & { url: string })[]>([]);
  useEffect(() => {
    let urls: string[] = [];
    listPhotos().then((p) => {
      const withUrl = p.map((x) => ({ ...x, url: URL.createObjectURL(x.blob) }));
      urls = withUrl.map((x) => x.url);
      setPhotos(withUrl);
    });
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, []);
  const q = t.analysis.questions as Record<string, { options: Record<string, string> }>;
  const r = m.result;
  const since = new Date(m.state.memberSince ?? Date.now()).toLocaleDateString(LOCALES[locale].intl, { month: "long", year: "numeric" });
  const earned = m.medals.filter((x) => x.earned);

  return (
    <div className="p-5">
      <Header title={t.profile.title} onBack={onBack} onClose={onClose} />
      <div className="mt-5 flex items-center gap-4 rounded-3xl bg-white p-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[#9D88D8] text-3xl text-white">{(m.state.name || "S").charAt(0).toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="text-xl">{m.state.name || t.appHome.welcome}</p>
          <p className="text-xs text-muted">{fmt(t.profile.memberSince, { date: since })}</p>
          <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
            <span className="rounded-full bg-[#EEE8FB] px-2.5 py-1">{fmt(t.home2.level, { n: m.level.level })} · {t.progress2.levels[m.level.index]}</span>
            <span className="rounded-full px-2.5 py-1 text-ink" style={{ background: LEAGUE_COLORS[m.league.index] + "55" }}>🏆 {t.progress2.leagues[m.league.index]}</span>
          </div>
        </div>
      </div>

      <h3 className="mt-6 text-lg">{t.profile.progressTitle}</h3>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[
          [t.progress.glow, m.glow],
          [t.progress2.routines, m.stats.routines],
          [t.progress2.bestStreak, m.stats.bestStreak],
          [t.progress2.minutes, m.stats.minutes],
          [t.progress2.activeDays, m.stats.activeDays.size],
          [t.progress2.medalsTitle, earned.length],
        ].map(([k, v]) => (
          <div key={k as string} className="rounded-2xl bg-white p-3">
            <p className="text-[11px] leading-tight text-muted">{k}</p>
            <p className="mt-1 font-display text-2xl">{v}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-6 text-lg">{t.profile.analysisTitle}</h3>
      <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
        {[
          [t.profile.skin, q.skinType.options[r.raw.skinType ?? "normal"]],
          [t.profile.zone, q.zone.options[r.raw.zone ?? "eyes"]],
          [t.profile.goal, q.goal.options[r.raw.goal ?? "glow"]],
          [t.profile.start, `${r.score} → ${r.potential}`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white p-3">
            <p className="text-[11px] text-muted">{k}</p>
            <p className="mt-0.5 leading-snug">{v}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-6 text-lg">{t.profile.medals}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {earned.length === 0 && <p className="text-sm text-muted">{t.medals.first.text}</p>}
        {earned.map((x) => (
          <span key={x.id} className="rounded-full bg-white px-3 py-1.5 text-sm">{x.icon} {t.medals[x.id].name}</span>
        ))}
      </div>

      <h3 className="mt-6 text-lg">{t.profile.photosTitle}</h3>
      {photos.length === 0 ? (
        <div className="mt-2 flex items-center gap-3 rounded-2xl bg-white p-4 text-sm text-muted">
          <Photo file="routines/face-wake-1.jpg" ratio="1:1" tone="rose" bare className="h-12 w-12 shrink-0 rounded-xl opacity-60" />
          {t.profile.photosEmpty}
        </div>
      ) : (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {photos.map((p) => (
            <figure key={p.id} className="relative overflow-hidden rounded-2xl">
              <img src={p.url} alt="" className="aspect-[9/16] w-full object-cover" />
              <figcaption className="absolute bottom-1.5 left-1.5 rounded-full bg-white/90 px-2 py-0.5 text-[10px]">{p.tag}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

function Settings({ onBack, onClose, locale, setLocale, onTour, onRequestNotify }: {
  onBack: () => void; onClose: () => void; locale: Locale; setLocale: (l: Locale) => void; onTour: () => void; onRequestNotify: () => Promise<boolean>;
}) {
  const { t } = useI18n();
  const m = useMember();
  const S = t.settings;
  const set = (patch: Partial<typeof m.state.settings>) => m.update((s) => ({ settings: { ...s.settings, ...patch } }));
  const row = "flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 last:border-0";
  const Toggle = ({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) => (
    <button role="switch" aria-checked={on} aria-label={label} onClick={onChange} className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-[#9D88D8]" : "bg-line"}`}>
      <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
  return (
    <div className="p-5">
      <Header title={S.title} onBack={onBack} onClose={onClose} />

      <p className="mt-5 px-1 text-xs uppercase tracking-[0.15em] text-muted">{S.language}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {(Object.keys(LOCALES) as Locale[]).map((l) => (
          <button key={l} onClick={() => setLocale(l)} className={`rounded-2xl px-3 py-3 text-sm ${l === locale ? "bg-ink text-cream" : "bg-white"}`}>
            {LOCALES[l].label}
          </button>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl bg-white">
        <label className={row}>
          <span className="text-[15px]">{S.name}</span>
          <input id="settings-name" value={m.state.name} onChange={(e) => m.update({ name: e.target.value })} placeholder={S.namePlaceholder} className="w-40 rounded-xl bg-shell px-3 py-2 text-right text-base outline-none" />
        </label>
        <div className={row}>
          <span>
            <span className="block text-[15px]">{S.notifyTitle}</span>
            <span className="block text-xs text-muted">{S.notifyText}</span>
          </span>
          <Toggle
            label={S.notifyTitle}
            on={m.state.settings.notify}
            onChange={async () => {
              if (m.state.settings.notify) return set({ notify: false });
              set({ notify: await onRequestNotify() });
            }}
          />
        </div>
        <label className={row}>
          <span className="text-[15px]">{S.reminderHour}</span>
          <select id="settings-hour" value={m.state.settings.reminderHour} onChange={(e) => set({ reminderHour: Number(e.target.value) })} className="rounded-xl bg-shell px-3 py-2 text-base">
            {Array.from({ length: 17 }, (_, i) => i + 6).map((h) => (
              <option key={h} value={h}>{String(h).padStart(2, "0")}:00</option>
            ))}
          </select>
        </label>
        <div className={row}>
          <span className="text-[15px]">{S.dailyGoal}</span>
          <div className="flex gap-1">
            {[10, 15, 25].map((n) => (
              <button key={n} onClick={() => set({ dailyMinutes: n })} className={`rounded-full px-3 py-1.5 text-sm ${m.state.settings.dailyMinutes === n ? "bg-ink text-cream" : "bg-shell"}`}>
                {fmt(S.minutes, { n })}
              </button>
            ))}
          </div>
        </div>
        <div className={row}>
          <span className="text-[15px]">{S.sound}</span>
          <Toggle label={S.sound} on={m.state.settings.sound} onChange={() => set({ sound: !m.state.settings.sound })} />
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl bg-white">
        <button onClick={onTour} className={`${row} w-full text-left text-[15px]`}>{S.tutorial}<span className="text-muted">›</span></button>
        <button
          onClick={() => {
            if (!window.confirm(S.clearConfirm)) return;
            clearPhotos();
            m.update({ done: [], checkins: [], favorites: [], programDays: {}, notifications: [], medalsSeen: [], photos: 0, onboarded: false });
            onClose();
          }}
          className={`${row} w-full text-left text-[15px] text-[#B25D74]`}
        >
          {S.clear}
        </button>
      </div>
      <p className="mt-4 text-center text-xs text-muted">{S.privacy}</p>
    </div>
  );
}
