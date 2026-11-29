import type { PillarId } from "./pillars";

/** Structure & scoring only — question texts live in src/i18n/locales/*.ts (quiz.questions). */
export type QuizOption = {
  id: string;
  emoji?: string;
  /** Routines this answer points to (used to build the personal plan) */
  pillars?: PillarId[];
  /** Points added to the "Soft Score" (higher = better baseline) */
  score?: number;
};

export type QuizQuestionId = "age" | "mirror" | "skincare" | "sleep" | "movement" | "time" | "tried";

export type QuizQuestion = { id: QuizQuestionId; multi?: boolean; options: QuizOption[] };

export const QUIZ: QuizQuestion[] = [
  {
    id: "age",
    options: [
      { id: "30s", emoji: "🌱" },
      { id: "40s", emoji: "🌷" },
      { id: "50s", emoji: "🌸" },
      { id: "60s", emoji: "🌼" },
    ],
  },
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
    id: "skincare",
    options: [
      { id: "none", score: 6 },
      { id: "basic", score: 10 },
      { id: "lots", score: 8 },
    ],
  },
  {
    id: "sleep",
    options: [
      { id: "rested", score: 15 },
      { id: "ok", score: 10 },
      { id: "tired", score: 4, pillars: ["sleep"] },
      { id: "broken", score: 2, pillars: ["sleep", "stretch"] },
    ],
  },
  {
    id: "movement",
    options: [
      { id: "daily", score: 15 },
      { id: "weekly", score: 11 },
      { id: "rarely", score: 5, pillars: ["pilates"] },
      { id: "never", score: 3, pillars: ["pilates", "stretch"] },
    ],
  },
  {
    id: "time",
    options: [
      { id: "10", emoji: "☕" },
      { id: "15", emoji: "🌿" },
      { id: "25", emoji: "🧘‍♀️" },
    ],
  },
  {
    id: "tried",
    multi: true,
    options: [{ id: "creams" }, { id: "gym" }, { id: "diets" }, { id: "apps" }, { id: "none" }],
  },
];
