import type { PillarId } from "./pillars";

/**
 * Skin analysis — 16 questions. Structure & scoring only; texts live in locales (analysis.questions).
 * Each option can feed the 6 result dimensions (0–100) and point to routines.
 */
export type DimId = "hydration" | "rest" | "calm" | "circulation" | "posture" | "routine";

export type AnalysisOption = {
  id: string;
  pillars?: PillarId[];
  /** Points per dimension (averaged with other answers feeding the same dimension) */
  dims?: Partial<Record<DimId, number>>;
};

export type QuestionId =
  | "age" | "skinType" | "mirror" | "zone" | "morning" | "skincare" | "spend" | "water"
  | "sleepHours" | "stress" | "screen" | "movement" | "tension" | "tried" | "time" | "goal";

export type AnalysisQuestion = { id: QuestionId; multi?: boolean; options: AnalysisOption[] };

/** A step is a question or a short "insight" card between questions. */
export type AnalysisStep = { kind: "question"; q: AnalysisQuestion } | { kind: "insight"; index: number };

export const QUESTIONS: AnalysisQuestion[] = [
  { id: "age", options: [{ id: "30s" }, { id: "40s" }, { id: "50s" }, { id: "60s" }] },
  { id: "skinType", options: [{ id: "dry" }, { id: "oily" }, { id: "combo" }, { id: "normal" }, { id: "sensitive" }] },
  {
    id: "mirror",
    multi: true,
    options: [
      { id: "puffy", pillars: ["massage"] },
      { id: "lines", pillars: ["face"] },
      { id: "firmness", pillars: ["face", "pilates"] },
      { id: "dull", pillars: ["massage", "sleep"] },
      { id: "tension", pillars: ["stretch"] },
      { id: "posture", pillars: ["pilates", "stretch"] },
    ],
  },
  {
    id: "zone",
    options: [
      { id: "eyes", pillars: ["massage"] },
      { id: "forehead", pillars: ["face", "stretch"] },
      { id: "jaw", pillars: ["face", "pilates"] },
      { id: "cheeks", pillars: ["face"] },
      { id: "mouth", pillars: ["face"] },
    ],
  },
  {
    id: "morning",
    options: [
      { id: "puffy", pillars: ["massage"], dims: { rest: 45 } },
      { id: "tired", pillars: ["sleep"], dims: { rest: 40 } },
      { id: "ok", dims: { rest: 70 } },
      { id: "fresh", dims: { rest: 90 } },
    ],
  },
  {
    id: "skincare",
    options: [
      { id: "none", dims: { routine: 35 } },
      { id: "basic", dims: { routine: 65 } },
      { id: "lots", dims: { routine: 55 } },
    ],
  },
  { id: "spend", options: [{ id: "lt20" }, { id: "20to50" }, { id: "50to100" }, { id: "gt100" }] },
  {
    id: "water",
    options: [
      { id: "1to2", pillars: ["nourish"], dims: { hydration: 35 } },
      { id: "3to5", dims: { hydration: 60 } },
      { id: "6to8", dims: { hydration: 85 } },
      { id: "gt8", dims: { hydration: 92 } },
    ],
  },
  {
    id: "sleepHours",
    options: [
      { id: "lt5", pillars: ["sleep"], dims: { rest: 30 } },
      { id: "5to6", pillars: ["sleep"], dims: { rest: 52 } },
      { id: "7to8", dims: { rest: 85 } },
      { id: "gt8", dims: { rest: 78 } },
    ],
  },
  {
    id: "stress",
    options: [
      { id: "1", dims: { calm: 92 } },
      { id: "2", dims: { calm: 78 } },
      { id: "3", dims: { calm: 60 } },
      { id: "4", pillars: ["stretch", "sleep"], dims: { calm: 42 } },
      { id: "5", pillars: ["stretch", "sleep"], dims: { calm: 28 } },
    ],
  },
  {
    id: "screen",
    options: [
      { id: "lt2", dims: { posture: 88 } },
      { id: "2to4", dims: { posture: 70 } },
      { id: "4to6", pillars: ["stretch"], dims: { posture: 50 } },
      { id: "gt6", pillars: ["stretch", "pilates"], dims: { posture: 32 } },
    ],
  },
  {
    id: "movement",
    options: [
      { id: "daily", dims: { circulation: 90 } },
      { id: "weekly", dims: { circulation: 70 } },
      { id: "rarely", pillars: ["pilates"], dims: { circulation: 42 } },
      { id: "never", pillars: ["pilates", "stretch"], dims: { circulation: 28 } },
    ],
  },
  {
    id: "tension",
    options: [
      { id: "often", pillars: ["stretch"], dims: { calm: 35, posture: 35 } },
      { id: "sometimes", dims: { calm: 62, posture: 62 } },
      { id: "rarely", dims: { calm: 88, posture: 88 } },
    ],
  },
  { id: "tried", multi: true, options: [{ id: "creams" }, { id: "gym" }, { id: "diets" }, { id: "apps" }, { id: "none" }] },
  { id: "time", options: [{ id: "10" }, { id: "15" }, { id: "25" }] },
  { id: "goal", options: [{ id: "rested" }, { id: "firm" }, { id: "depuff" }, { id: "glow" }, { id: "calm" }] },
];

/** Order of screens: questions with 3 insight cards in between. */
export const STEPS: AnalysisStep[] = (() => {
  const s: AnalysisStep[] = [];
  QUESTIONS.forEach((q, i) => {
    s.push({ kind: "question", q });
    if (i === 4) s.push({ kind: "insight", index: 0 }); // after "morning"
    if (i === 10) s.push({ kind: "insight", index: 1 }); // after "screen"
    if (i === 13) s.push({ kind: "insight", index: 2 }); // after "tried"
  });
  return s;
})();

/** Rough monthly spend used in the result (€), per answer. */
export const SPEND_EUR: Record<string, number> = { lt20: 15, "20to50": 35, "50to100": 75, gt100: 120 };
