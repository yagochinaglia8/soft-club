import type { BlobTone, BlobShape } from "@/components/ui/Blob";

export type PillarId = "skin" | "sleep" | "move" | "mind" | "nourish" | "energy";

export type Pillar = {
  id: PillarId;
  name: string;
  short: string;
  description: string;
  tone: BlobTone;
  shape: BlobShape;
  ritual: string;
  minutes: number;
};

export const PILLARS: Pillar[] = [
  {
    id: "skin",
    name: "Skin & Face",
    short: "Glow rituals",
    description: "Face yoga, lymphatic massage and simple routines that work with your skin as it changes.",
    tone: "rose",
    shape: "lotus",
    ritual: "5-min lymphatic face flow",
    minutes: 5,
  },
  {
    id: "sleep",
    name: "Deep Sleep",
    short: "Evening wind-down",
    description: "Guided wind-downs and sleep hygiene to wake up rested — not just older.",
    tone: "lilac",
    shape: "wave",
    ritual: "Evening body scan",
    minutes: 10,
  },
  {
    id: "move",
    name: "Gentle Strength",
    short: "Mobility & tone",
    description: "Low-impact strength and mobility that protect joints, posture and bone density.",
    tone: "sage",
    shape: "peak",
    ritual: "12-min mobility & tone",
    minutes: 12,
  },
  {
    id: "mind",
    name: "Calm Mind",
    short: "Breath & focus",
    description: "Breathwork and micro-meditations for stress, focus and emotional balance.",
    tone: "lilac",
    shape: "orb",
    ritual: "4-7-8 breath reset",
    minutes: 4,
  },
  {
    id: "nourish",
    name: "Nourish",
    short: "Simple food habits",
    description: "Easy, realistic food habits for glow, digestion and steady energy. No diets.",
    tone: "peach",
    shape: "wave",
    ritual: "Morning glow plate",
    minutes: 5,
  },
  {
    id: "energy",
    name: "Energy",
    short: "Daily vitality",
    description: "Morning activation, light exposure and rhythm habits for all-day energy.",
    tone: "butter",
    shape: "peak",
    ritual: "Sunlight & activation",
    minutes: 6,
  },
];

export const pillarById = (id: PillarId) => PILLARS.find((p) => p.id === id)!;
