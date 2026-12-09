import type { PillarId } from "@/data/pillars";

/**
 * Routines are real photos, step by step (no videos).
 * Each step photo lives in public/images/routines/{routineId}-{n}.jpg (4:5, n starts at 1).
 * Titles and step texts live in src/i18n/locales/*.ts → routines.
 */
export type RoutineId = "face-wake" | "face-lift" | "eyes" | "depuff" | "neck" | "pilates-core" | "stretch-open" | "sleep-wind";

export type Routine = { id: RoutineId; pillar: PillarId; skin: boolean; seconds: number[]; tone: "rose" | "peach" | "lilac" | "sage" | "butter" };

export const ROUTINES: Routine[] = [
  { id: "face-wake", pillar: "face", skin: true, seconds: [60, 60, 90, 90], tone: "rose" },
  { id: "face-lift", pillar: "face", skin: true, seconds: [60, 90, 90, 60], tone: "peach" },
  { id: "eyes", pillar: "face", skin: true, seconds: [45, 60, 60, 45], tone: "lilac" },
  { id: "depuff", pillar: "massage", skin: true, seconds: [45, 60, 60, 75], tone: "peach" },
  { id: "neck", pillar: "massage", skin: true, seconds: [60, 60, 60, 60], tone: "butter" },
  { id: "pilates-core", pillar: "pilates", skin: false, seconds: [90, 120, 120, 90, 60], tone: "sage" },
  { id: "stretch-open", pillar: "stretch", skin: false, seconds: [60, 75, 75, 90], tone: "lilac" },
  { id: "sleep-wind", pillar: "sleep", skin: false, seconds: [90, 90, 90, 90], tone: "lilac" },
];

export const routineById = (id: RoutineId) => ROUTINES.find((r) => r.id === id)!;
export const routineMinutes = (r: Routine) => Math.max(1, Math.round(r.seconds.reduce((a, b) => a + b, 0) / 60));
export const stepPhoto = (id: RoutineId, n: number) => `routines/${id}-${n}.jpg`;

/** The routine used for each pillar of her personal plan. */
export const ROUTINE_FOR_PILLAR: Record<PillarId, RoutineId> = {
  face: "face-wake",
  massage: "depuff",
  pilates: "pilates-core",
  stretch: "stretch-open",
  sleep: "sleep-wind",
  nourish: "face-lift",
};

/** Program catalog shown in the app. `upsell` programs are sold inside the app. */
export type ProgramId = "glowFace" | "dePuff" | "pilates" | "release" | "sculpt";
export const PROGRAMS: { id: ProgramId; routines: RoutineId[]; category: "face" | "body" | "calm"; days: number; upsell?: "sculpt" }[] = [
  { id: "glowFace", routines: ["face-wake", "face-lift", "eyes"], category: "face", days: 21 },
  { id: "dePuff", routines: ["depuff", "neck"], category: "face", days: 14 },
  { id: "pilates", routines: ["pilates-core"], category: "body", days: 21 },
  { id: "release", routines: ["stretch-open", "sleep-wind"], category: "calm", days: 14 },
  { id: "sculpt", routines: ["face-lift", "neck"], category: "face", days: 21, upsell: "sculpt" },
];
