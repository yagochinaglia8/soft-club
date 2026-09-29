import { QUIZ } from "@/data/quiz";
import { PILLARS, type Pillar, type PillarId } from "@/data/pillars";
import type { Answers } from "@/context/FunnelContext";

/** Turns quiz answers into a personal plan: focus pillars, Soft Score and daily minutes. */
export function buildPlan(answers: Answers) {
  const weight: Record<PillarId, number> = { skin: 0, sleep: 0, move: 0, mind: 0, nourish: 0, energy: 0 };
  let score = 40;

  for (const q of QUIZ) {
    for (const optId of answers[q.id] ?? []) {
      const opt = q.options.find((o) => o.id === optId);
      opt?.pillars?.forEach((p) => (weight[p] += q.id === "concerns" ? 2 : 1));
      score += opt?.score ?? 0;
    }
  }

  const ranked = [...PILLARS].sort((a, b) => weight[b.id] - weight[a.id]);
  const focus: Pillar[] = ranked.filter((p) => weight[p.id] > 0).slice(0, 3);
  while (focus.length < 3) focus.push(ranked[focus.length]);

  const minutes = Number(answers.time?.[0] ?? 15);

  return {
    focus,
    softScore: Math.min(92, Math.max(38, score)),
    potential: 88,
    minutes,
  };
}

export const money = (value: number) => `€${value.toFixed(value % 1 === 0 ? 0 : 2)}`;
