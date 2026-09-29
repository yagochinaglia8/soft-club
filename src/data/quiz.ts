import type { PillarId } from "./pillars";

export type QuizOption = {
  id: string;
  label: string;
  emoji?: string;
  /** Pillars this answer points to (used to build the personal plan) */
  pillars?: PillarId[];
  /** Points added to the "Soft Score" (higher = better baseline) */
  score?: number;
};

export type QuizQuestion = {
  id: string;
  title: string;
  subtitle?: string;
  multi?: boolean;
  options: QuizOption[];
};

export const QUIZ: QuizQuestion[] = [
  {
    id: "age",
    title: "Which stage are you in?",
    subtitle: "Every decade asks for a different kind of care.",
    options: [
      { id: "30s", label: "30 – 39", emoji: "🌱" },
      { id: "40s", label: "40 – 49", emoji: "🌷" },
      { id: "50s", label: "50 – 59", emoji: "🌸" },
      { id: "60s", label: "60+", emoji: "🌼" },
    ],
  },
  {
    id: "concerns",
    title: "What would you love to feel better about?",
    subtitle: "Choose as many as you like.",
    multi: true,
    options: [
      { id: "skin", label: "My skin & face", pillars: ["skin"] },
      { id: "sleep", label: "My sleep", pillars: ["sleep"] },
      { id: "body", label: "Stiffness & posture", pillars: ["move"] },
      { id: "stress", label: "Stress & overthinking", pillars: ["mind"] },
      { id: "energy", label: "Low energy", pillars: ["energy"] },
      { id: "food", label: "Bloating & food habits", pillars: ["nourish"] },
    ],
  },
  {
    id: "sleep",
    title: "How do you usually wake up?",
    options: [
      { id: "rested", label: "Rested and ready", score: 15 },
      { id: "ok", label: "Okay, after coffee", score: 10 },
      { id: "tired", label: "Tired most days", score: 4, pillars: ["sleep"] },
      { id: "broken", label: "I wake up during the night", score: 2, pillars: ["sleep", "mind"] },
    ],
  },
  {
    id: "energy",
    title: "How is your energy in the afternoon?",
    options: [
      { id: "steady", label: "Steady", score: 15 },
      { id: "dip", label: "A small dip", score: 10 },
      { id: "crash", label: "I crash hard", score: 4, pillars: ["energy", "nourish"] },
    ],
  },
  {
    id: "movement",
    title: "How often do you move your body on purpose?",
    options: [
      { id: "daily", label: "Almost every day", score: 15 },
      { id: "weekly", label: "2–3 times a week", score: 11 },
      { id: "rarely", label: "Rarely", score: 5, pillars: ["move"] },
      { id: "never", label: "I'd like to start", score: 3, pillars: ["move"] },
    ],
  },
  {
    id: "time",
    title: "How much time can you give yourself each day?",
    subtitle: "Be honest — we'll design around real life.",
    options: [
      { id: "10", label: "10 minutes", emoji: "☕" },
      { id: "15", label: "15 minutes", emoji: "🌿" },
      { id: "25", label: "20–30 minutes", emoji: "🧘‍♀️" },
    ],
  },
  {
    id: "tried",
    title: "What hasn't worked for you before?",
    multi: true,
    options: [
      { id: "expensive", label: "Expensive creams & products" },
      { id: "intense", label: "Intense workouts" },
      { id: "diets", label: "Strict diets" },
      { id: "apps", label: "Apps I forgot to open" },
      { id: "none", label: "I'm just starting" },
    ],
  },
];
