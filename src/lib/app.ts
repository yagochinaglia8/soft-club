import { useMemo } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { computeResult } from "@/lib/analysis";
import { ROUTINE_FOR_PILLAR, routineById, type RoutineId } from "@/data/routines";

export const today = () => new Date().toISOString().slice(0, 10);
const key = (date: string, id: RoutineId) => `${date}:${id}`;

/** Member data shared by the app tabs (stored on the device in this demo). */
export function useMember() {
  const { state, update } = useFunnel();
  const result = useMemo(() => computeResult(state.answers), [state.answers]);
  const plan = result.focus.map((p) => routineById(ROUTINE_FOR_PILLAR[p.id]));
  const d = today();

  const isDone = (id: RoutineId, date = d) => state.done.includes(key(date, id));
  const markDone = (id: RoutineId) => {
    if (!isDone(id)) update({ done: [...state.done, key(d, id)] });
  };
  const toggleFav = (id: string) =>
    update({ favorites: state.favorites.includes(id) ? state.favorites.filter((f) => f !== id) : [...state.favorites, id] });

  const activeDays = new Set(state.done.map((x) => x.slice(0, 10)));
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const day = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    if (activeDays.has(day)) streak++;
    else if (i > 0) break;
  }
  const doneToday = plan.filter((r) => isDone(r.id)).length;
  const glow = Math.min(99, result.score + activeDays.size * 2 + doneToday);

  return { state, update, result, plan, isDone, markDone, toggleFav, activeDays, streak, doneToday, glow };
}
