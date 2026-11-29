import type { BlobTone, BlobShape } from "@/components/ui/Blob";

/**
 * The app is ~70% skin (face yoga + face massage) and ~30% body (Pilates + stretching),
 * always explained through what the body routines do for the skin.
 * Names and descriptions live in src/i18n/locales/*.ts (pillars.items).
 */
export type PillarId = "face" | "massage" | "pilates" | "stretch" | "sleep" | "nourish";

export type Pillar = {
  id: PillarId;
  /** true = skin routine (face). false = body/lifestyle routine that supports the skin */
  skin: boolean;
  tone: BlobTone;
  shape: BlobShape;
  minutes: number;
  /** Photo for the card — drop the real file in public/images/ */
  image: string;
};

export const PILLARS: Pillar[] = [
  { id: "face", skin: true, tone: "rose", shape: "lotus", minutes: 5, image: "pillar-face.jpg" },
  { id: "massage", skin: true, tone: "peach", shape: "orb", minutes: 4, image: "pillar-massage.jpg" },
  { id: "pilates", skin: false, tone: "sage", shape: "peak", minutes: 8, image: "pillar-pilates.jpg" },
  { id: "stretch", skin: false, tone: "lilac", shape: "wave", minutes: 5, image: "pillar-stretch.jpg" },
  { id: "sleep", skin: false, tone: "lilac", shape: "orb", minutes: 6, image: "pillar-sleep.jpg" },
  { id: "nourish", skin: false, tone: "butter", shape: "wave", minutes: 3, image: "pillar-nourish.jpg" },
];

export const pillarById = (id: PillarId) => PILLARS.find((p) => p.id === id)!;
