import { QUESTIONS, SPEND_EUR, type DimId } from "@/data/analysis";
import { PILLARS, pillarById, type Pillar, type PillarId } from "@/data/pillars";
import type { Answers } from "@/context/FunnelContext";

export const DIMS: DimId[] = ["rest", "hydration", "calm", "posture", "circulation", "routine"];

/** Default value for a dimension nobody answered yet. */
const BASE: Record<DimId, number> = { hydration: 60, rest: 60, calm: 60, circulation: 60, posture: 60, routine: 60 };

export type InsightId = "sleep" | "water" | "screen" | "stress" | "move" | "puffy" | "spend" | "tension";

/**
 * Turns the 16 answers into a result: 6 dimensions now vs. estimated potential,
 * a glow score, 3 routines (2 face + 1 body ≈ 70/30), personal insights and data.
 * The potential is an estimate if she follows the plan 5+ days a week — shown as such.
 */
export function computeResult(answers: Answers) {
  const sums: Record<DimId, number[]> = { hydration: [], rest: [], calm: [], circulation: [], posture: [], routine: [] };
  const weight: Record<PillarId, number> = { face: 1, massage: 0, pilates: 0, stretch: 0, sleep: 0, nourish: 0 };

  for (const q of QUESTIONS) {
    for (const id of answers[q.id] ?? []) {
      const opt = q.options.find((o) => o.id === id);
      if (!opt) continue;
      opt.pillars?.forEach((p) => (weight[p] += q.id === "mirror" || q.id === "zone" ? 2 : 1));
      Object.entries(opt.dims ?? {}).forEach(([d, v]) => sums[d as DimId].push(v as number));
    }
  }

  const dims = DIMS.map((id) => {
    const vals = sums[id];
    const now = Math.round(vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : BASE[id]);
    const potential = Math.min(94, Math.round(now + (100 - now) * 0.55));
    return { id, now, potential };
  });

  const avg = (k: "now" | "potential") => Math.round(dims.reduce((a, d) => a + d[k], 0) / dims.length);
  const score = Math.max(28, Math.min(90, avg("now")));
  const potential = Math.max(score + 12, Math.min(93, avg("potential")));

  const byWeight = (a: Pillar, b: Pillar) => weight[b.id] - weight[a.id];
  const secondSkin = PILLARS.filter((p) => p.id !== "face" && (p.skin || p.id === "sleep" || p.id === "nourish")).sort(byWeight)[0];
  const body = PILLARS.filter((p) => p.id === "pilates" || p.id === "stretch").sort(byWeight)[0];
  const focus: Pillar[] = [pillarById("face"), secondSkin, body];

  const a = (id: string) => answers[id]?.[0];
  const insights: InsightId[] = [];
  if (["lt5", "5to6"].includes(a("sleepHours") ?? "")) insights.push("sleep");
  if (["1to2", "3to5"].includes(a("water") ?? "")) insights.push("water");
  if (["4to6", "gt6"].includes(a("screen") ?? "")) insights.push("screen");
  if (["4", "5"].includes(a("stress") ?? "")) insights.push("stress");
  if (a("tension") === "often") insights.push("tension");
  if (["rarely", "never"].includes(a("movement") ?? "")) insights.push("move");
  if (a("morning") === "puffy" || (answers.mirror ?? []).includes("puffy")) insights.push("puffy");
  if (["50to100", "gt100"].includes(a("spend") ?? "")) insights.push("spend");
  if (insights.length < 3) for (const id of ["puffy", "move", "tension"] as InsightId[]) if (!insights.includes(id)) insights.push(id);

  const weakest = [...dims].sort((x, y) => x.now - y.now)[0];

  return {
    score,
    potential,
    dims,
    weakest: weakest.id,
    focus,
    insights: insights.slice(0, 4),
    minutes: Number(a("time") ?? 15),
    spend: SPEND_EUR[a("spend") ?? "20to50"] ?? 35,
    raw: {
      age: a("age"),
      skinType: a("skinType"),
      zone: a("zone"),
      sleepHours: a("sleepHours"),
      water: a("water"),
      screen: a("screen"),
      goal: a("goal"),
    },
  };
}

export type AnalysisResult = ReturnType<typeof computeResult>;
