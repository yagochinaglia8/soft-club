import { useMemo } from "react";
import { useFunnel, type FunnelState } from "@/context/FunnelContext";
import { computeResult } from "@/lib/analysis";
import { PROGRAMS, ROUTINES, ROUTINE_FOR_PILLAR, routineById, routineMinutes, type ProgramId, type RoutineId } from "@/data/routines";

export const today = () => new Date().toISOString().slice(0, 10);
export const dayStr = (offset: number) => new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
const key = (date: string, id: RoutineId) => `${date}:${id}`;
const daysBetween = (a: string, b: string) => Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);

/* ---------- Points, levels and leagues ---------- */
/** Points: routine 10 · full plan day +20 · check in 5 · day photo 10 · streak bonus up to +15 a day. */
export const POINTS = { routine: 10, fullDay: 20, checkin: 5, photo: 10 };
/** Cumulative points needed for each level (12 levels). Long curve on purpose: about 6 months of steady use. */
export const LEVELS = [0, ...Array.from({ length: 11 }, (_, i) => Math.round(160 * Math.pow(i + 1, 1.7)))];
/** Monthly league thresholds: Bronze, Silver, Gold, Platinum, Diamond. */
export const LEAGUES = [0, 300, 700, 1100, 1500];

/* ---------- Medals ---------- */
export type MedalId =
  | "first" | "streak3" | "streak7" | "streak21" | "streak30" | "r10" | "r50" | "r100" | "explorer" | "photo" | "checkin7" | "night" | "program";
export const MEDALS: { id: MedalId; icon: string; test: (s: Stats) => boolean }[] = [
  { id: "first", icon: "🌱", test: (s) => s.routines >= 1 },
  { id: "streak3", icon: "✨", test: (s) => s.bestStreak >= 3 },
  { id: "streak7", icon: "🌙", test: (s) => s.bestStreak >= 7 },
  { id: "streak21", icon: "🌸", test: (s) => s.bestStreak >= 21 },
  { id: "streak30", icon: "💫", test: (s) => s.bestStreak >= 30 },
  { id: "r10", icon: "🤍", test: (s) => s.routines >= 10 },
  { id: "r50", icon: "💜", test: (s) => s.routines >= 50 },
  { id: "r100", icon: "👑", test: (s) => s.routines >= 100 },
  { id: "explorer", icon: "🧭", test: (s) => s.distinct >= ROUTINES.length },
  { id: "photo", icon: "📸", test: (s) => s.photos >= 1 },
  { id: "checkin7", icon: "🫧", test: (s) => s.checkins >= 7 },
  { id: "night", icon: "🕯️", test: (s) => s.night >= 5 },
  { id: "program", icon: "🏅", test: (s) => s.programsDone >= 1 },
];

export type Stats = {
  routines: number;
  distinct: number;
  minutes: number;
  activeDays: Set<string>;
  streak: number;
  bestStreak: number;
  checkins: number;
  photos: number;
  night: number;
  programsDone: number;
  points: number;
  monthPoints: number;
  weekDays: number;
};

export function computeStats(state: FunnelState, plan: RoutineId[]): Stats {
  const entries = state.done.map((x) => ({ date: x.slice(0, 10), id: x.slice(11) as RoutineId }));
  const activeDays = new Set(entries.map((e) => e.date));
  const byDay = new Map<string, Set<string>>();
  entries.forEach((e) => byDay.set(e.date, (byDay.get(e.date) ?? new Set()).add(e.id)));

  // current streak (today may still be open)
  let streak = 0;
  for (let i = 0; i < 400; i++) {
    if (activeDays.has(dayStr(i))) streak++;
    else if (i > 0) break;
  }
  // best streak
  const sorted = [...activeDays].sort();
  let best = 0, run = 0;
  sorted.forEach((d, i) => {
    run = i && daysBetween(sorted[i - 1], d) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });

  const month = today().slice(0, 7);
  let points = 0, monthPoints = 0;
  const add = (date: string, p: number) => {
    points += p;
    if (date.startsWith(month)) monthPoints += p;
  };
  entries.forEach((e) => add(e.date, POINTS.routine));
  byDay.forEach((ids, date) => {
    if (plan.length && plan.every((id) => ids.has(id))) add(date, POINTS.fullDay);
  });
  state.checkins.forEach((c) => add(c.date, POINTS.checkin));
  // streak bonus: +5 per active day after the 3rd in a row, max +15
  run = 0;
  sorted.forEach((d, i) => {
    run = i && daysBetween(sorted[i - 1], d) === 1 ? run + 1 : 1;
    if (run > 3) add(d, Math.min(15, (run - 3) * 5));
  });
  points += state.photos * POINTS.photo;

  const programsDone = PROGRAMS.filter((p) => (state.programDays[p.id]?.length ?? 0) >= p.days).length;
  const weekDays = [...activeDays].filter((d) => daysBetween(d, today()) < 7).length;

  return {
    routines: entries.length,
    distinct: new Set(entries.map((e) => e.id)).size,
    minutes: entries.reduce((a, e) => a + routineMinutes(routineById(e.id)), 0),
    activeDays,
    streak,
    bestStreak: Math.max(best, streak),
    checkins: state.checkins.length,
    photos: state.photos,
    night: entries.filter((e) => e.id === "sleep-wind").length,
    programsDone,
    points,
    monthPoints,
    weekDays,
  };
}

export function levelOf(points: number) {
  let lvl = 0;
  LEVELS.forEach((t, i) => {
    if (points >= t) lvl = i;
  });
  const next = LEVELS[lvl + 1];
  return { level: lvl + 1, index: lvl, current: LEVELS[lvl], next: next ?? null, progress: next ? (points - LEVELS[lvl]) / (next - LEVELS[lvl]) : 1 };
}

export function leagueOf(monthPoints: number) {
  let i = 0;
  LEAGUES.forEach((t, j) => {
    if (monthPoints >= t) i = j;
  });
  return { index: i, next: LEAGUES[i + 1] ?? null };
}

/**
 * Glow score: grows slowly with consistency and fades a little when she pauses.
 * Weighted active days (recent days count more) move the score towards her potential, never all the way fast.
 */
export function glowScore(start: number, potential: number, activeDays: Set<string>, onDate = today()) {
  let w = 0;
  activeDays.forEach((d) => {
    const age = daysBetween(d, onDate);
    if (age >= 0) w += Math.exp(-age / 60);
  });
  return Math.round(start + (potential - start) * (1 - Math.exp(-w / 40)));
}

/* ---------- Hook ---------- */
export function useMember() {
  const { state, update } = useFunnel();
  const result = useMemo(() => computeResult(state.answers), [state.answers]);
  const plan = result.focus.map((p) => routineById(ROUTINE_FOR_PILLAR[p.id]));
  const d = today();
  const stats = useMemo(() => computeStats(state, plan.map((r) => r.id)), [state, plan]);

  const isDone = (id: RoutineId, date = d) => state.done.includes(key(date, id));
  const markDone = (id: RoutineId) => {
    update((s) => (s.done.includes(key(d, id)) ? {} : { done: [...s.done, key(d, id)], memberSince: s.memberSince ?? Date.now() }));
  };
  /** Marks today as a day of the program. Returns the day number (1 based). */
  const markProgramDay = (pid: ProgramId) => {
    const days = state.programDays[pid] ?? [];
    const n = days.includes(d) ? days.indexOf(d) + 1 : days.length + 1;
    if (!days.includes(d)) update((s) => ({ programDays: { ...s.programDays, [pid]: [...(s.programDays[pid] ?? []), d] } }));
    return n;
  };
  const toggleFav = (id: string) =>
    update((s) => ({ favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id] }));

  const doneToday = plan.filter((r) => isDone(r.id)).length;
  const glow = glowScore(result.score, result.potential, stats.activeDays);
  const level = levelOf(stats.points);
  const league = leagueOf(stats.monthPoints);
  const medals = MEDALS.map((m) => ({ ...m, earned: m.test(stats) }));

  return {
    state, update, result, plan, isDone, markDone, markProgramDay, toggleFav,
    activeDays: stats.activeDays, streak: stats.streak, doneToday, glow, stats, level, league, medals,
  };
}
