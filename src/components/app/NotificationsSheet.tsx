import { Sheet, CloseX } from "./Sheet";
import { timeAgo } from "@/lib/notify";
import { useFunnel } from "@/context/FunnelContext";
import { useI18n } from "@/i18n";

const ICON: Record<string, string> = { welcome: "🤍", reminder: "⏰", streak: "🔥", medal: "🏅", level: "🌸", weekly: "📈", tip: "💬" };

export function NotificationsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const { state, update } = useFunnel();
  const list = state.notifications;
  const markAll = () => update((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) }));
  return (
    <Sheet open={open} onClose={() => { markAll(); onClose(); }} label={t.notif.title} tone="bg-[#F4F1FB]">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl">{t.notif.title}</h2>
          <CloseX onClick={() => { markAll(); onClose(); }} label={t.menu.close} />
        </div>
        {list.some((n) => !n.read) && (
          <button onClick={markAll} className="mt-1 text-sm text-[#7E68C8]">{t.notif.markAll}</button>
        )}
        <ul className="mt-4 space-y-2">
          {list.length === 0 && <li className="rounded-2xl bg-white p-5 text-center text-sm text-muted">{t.notif.empty}</li>}
          {list.map((n) => (
            <li key={n.id} className={`flex gap-3 rounded-2xl p-3.5 ${n.read ? "bg-white/70" : "bg-white shadow-sm"}`}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#EEE8FB] text-lg">{ICON[n.kind] ?? "✨"}</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-start justify-between gap-2 text-[15px] leading-snug">
                  <span className={n.read ? "" : "font-semibold"}>{n.title}</span>
                  {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose" />}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-muted">{n.text}</p>
                <p className="mt-1 text-[11px] text-muted">{timeAgo(n.at, t.notif)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
