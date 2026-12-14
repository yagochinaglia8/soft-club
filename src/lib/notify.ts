import { useEffect } from "react";
import { today } from "@/lib/app";
import { fmt, useI18n } from "@/i18n";
import type { FunnelState } from "@/context/FunnelContext";

type Member = ReturnType<typeof import("@/lib/app").useMember>;
type N = FunnelState["notifications"][number];

/** Shows a system notification too, when she turned reminders on and allowed them. */
async function systemNotify(title: string, body: string) {
  try {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) reg.showNotification(title, { body, icon: "/icon-512.png", badge: "/icon-512.png" });
    else new Notification(title, { body, icon: "/icon-512.png" });
  } catch {
    /* ignore */
  }
}

/**
 * Creates in-app notifications from what is happening (welcome, daily reminder, streak at risk,
 * new medals, level up, weekly summary, tips). Each one has a stable id so it never repeats.
 */
export function useNotificationEngine(m: Member, enabled: boolean) {
  const { t } = useI18n();
  const n = t.notif;
  useEffect(() => {
    if (!enabled) return;
    const d = today();
    const hour = new Date().getHours();
    const have = new Set(m.state.notifications.map((x) => x.id));
    const fresh: N[] = [];
    const push = (id: string, kind: string, title: string, text: string, system = false) => {
      if (have.has(id)) return;
      fresh.push({ id, kind, title, text, at: Date.now(), read: false });
      if (system && m.state.settings.notify) systemNotify(title, text);
    };

    push("welcome", "welcome", n.welcome.title, n.welcome.text);
    if (m.doneToday === 0 && hour >= m.state.settings.reminderHour) push(`reminder:${d}`, "reminder", n.reminder.title, n.reminder.text, true);
    if (m.streak >= 2 && m.doneToday === 0 && hour >= 18) push(`streak:${d}`, "streak", fmt(n.streak.title, { n: m.streak }), n.streak.text, true);
    m.medals.filter((x) => x.earned).forEach((x) => {
      const md = t.medals[x.id];
      push(`medal:${x.id}`, "medal", fmt(n.medal.title, { name: md.name }), fmt(n.medal.text, { text: md.text }));
    });
    if (m.level.level > 1) push(`level:${m.level.level}`, "level", fmt(n.level.title, { name: t.progress2.levels[m.level.index] }), n.level.text);
    if (new Date().getDay() === 1 && m.stats.routines > 0) push(`weekly:${d}`, "weekly", n.weekly.title, fmt(n.weekly.text, { n: m.stats.weekDays, score: m.glow }));
    if (m.stats.activeDays.size >= 2) push("tip:ai", "tip", n.tip.title, n.tip.text);

    if (fresh.length) m.update((s) => ({ notifications: [...fresh, ...s.notifications].slice(0, 40) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, m.doneToday, m.streak, m.level.level, m.medals.filter((x) => x.earned).length, t]);
}

export function timeAgo(at: number, n: { now: string; minAgo: string; hAgo: string; dAgo: string }) {
  const min = Math.floor((Date.now() - at) / 60000);
  if (min < 1) return n.now;
  if (min < 60) return fmt(n.minAgo, { n: min });
  if (min < 1440) return fmt(n.hAgo, { n: Math.floor(min / 60) });
  return fmt(n.dAgo, { n: Math.floor(min / 1440) });
}
