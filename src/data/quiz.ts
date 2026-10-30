import type { PillarId } from "./pillars";

/** Structure & scoring only — question texts live in src/i18n/locales/*.ts (quiz.questions). */
export type QuizOption = {
  id: string;
  emoji?: string;
  /** Pillars this answer points to (used to build the personal plan) */
  pillars?: PillarId[];
  /** Points added to the "Soft Score" (higher = better baseline) */
  score?: number;
};

export type QuizQuestionId = "age" | "concerns" | "sleep" | "energy" | "movement" | "time" | "tried";

export type QuizQuestion = {
  id: QuizQuestionId;
  multi?: boolean;
  options: QuizOption[];
};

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
    id: "concerns",
    multi: true,
    options: [
      { id: "skin", pillars: ["skin"] },
      { id: "sleep", pillars: ["sleep"] },
      { id: "body", pillars: ["move"] },
      { id: "stress", pillars: ["mind"] },
      { id: "energy", pillars: ["energy"] },
      { id: "food", pillars: ["nourish"] },
    ],
  },
  {
    id: "sleep",
    options: [
      { id: "rested", score: 15 },
      { id: "ok", score: 10 },
      { id: "tired", score: 4, pillars: ["sleep"] },
      { id: "broken", score: 2, pillars: ["sleep", "mind"] },
    ],
  },
  {
    id: "energy",
    options: [
      { id: "steady", score: 15 },
      { id: "dip", score: 10 },
      { id: "crash", score: 4, pillars: ["energy", "nourish"] },
    ],
  },
  {
    id: "movement",
    options: [
      { id: "daily", score: 15 },
      { id: "weekly", score: 11 },
      { id: "rarely", score: 5, pillars: ["move"] },
      { id: "never", score: 3, pillars: ["move"] },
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
    options: [{ id: "expensive" }, { id: "intense" }, { id: "diets" }, { id: "apps" }, { id: "none" }],
  },
];
