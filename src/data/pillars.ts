import type { BlobTone, BlobShape } from "@/components/ui/Blob";

export type PillarId = "skin" | "sleep" | "move" | "mind" | "nourish" | "energy";

/** Structure only — names and descriptions live in src/i18n/locales/*.ts (pillars.items). */
export type Pillar = {
  id: PillarId;
  tone: BlobTone;
  shape: BlobShape;
  minutes: number;
  /** Photo for the pillar card — drop the real file in public/images/ */
  image: string;
};

export const PILLARS: Pillar[] = [
  { id: "skin", tone: "rose", shape: "lotus", minutes: 5, image: "pillar-skin.jpg" },
  { id: "sleep", tone: "lilac", shape: "wave", minutes: 10, image: "pillar-sleep.jpg" },
  { id: "move", tone: "sage", shape: "peak", minutes: 12, image: "pillar-move.jpg" },
  { id: "mind", tone: "lilac", shape: "orb", minutes: 4, image: "pillar-mind.jpg" },
  { id: "nourish", tone: "peach", shape: "wave", minutes: 5, image: "pillar-nourish.jpg" },
  { id: "energy", tone: "butter", shape: "peak", minutes: 6, image: "pillar-energy.jpg" },
];
