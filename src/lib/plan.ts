import { QUIZ } from "@/data/quiz";
import { PILLARS, pillarById, type Pillar, type PillarId } from "@/data/pillars";
import type { Answers } from "@/context/FunnelContext";

/**
 * Turns quiz answers into a personal plan.
 * Always 3 routines: face yoga + one more skin routine + one body routine that helps the skin
 * (≈70% face, 30% body), plus a glow score and the daily minutes.
 */
export function buildPlan(answers: Answers) {
  const weight: Record<PillarId, number> = { face: 1, massage: 0, pilates: 0, stretch: 0, sleep: 0, nourish: 0 };
  let score = 40;

  for (const q of QUIZ) {
    for (const optId of answers[q.id] ?? []) {
      const opt = q.options.find((o) => o.id === optId);
      opt?.pillars?.forEach((p) => (weight[p] += q.id === "mirror" ? 2 : 1));
      score += opt?.score ?? 0;
    }
  }

  const byWeight = (a: Pillar, b: Pillar) => weight[b.id] - weight[a.id];
  const secondSkin = PILLARS.filter((p) => p.id !== "face" && (p.skin || p.id === "sleep" || p.id === "nourish")).sort(byWeight)[0];
  const body = PILLARS.filter((p) => p.id === "pilates" || p.id === "stretch").sort(byWeight)[0];
  const focus: Pillar[] = [pillarById("face"), secondSkin, body];

  return {
    focus,
    softScore: Math.min(92, Math.max(38, score)),
    potential: 88,
    minutes: Number(answers.time?.[0] ?? 15),
  };
}
