import { useId } from "react";

export type BlobTone = "rose" | "lilac" | "sage" | "peach" | "butter";
export type BlobShape = "lotus" | "wave" | "peak" | "orb";

const TONES: Record<BlobTone, [string, string, string]> = {
  rose: ["#D98AA0", "#F2C1CD", "#FBE7EC"],
  lilac: ["#9D88D8", "#CBBEF0", "#EFEAFB"],
  sage: ["#86B592", "#BFDCC4", "#EAF4E9"],
  peach: ["#EFA98A", "#F8CDB5", "#FDEEE4"],
  butter: ["#E5C766", "#F3E1A1", "#FBF5DC"],
};

const SHAPES: Record<BlobShape, string> = {
  // Blurred lotus/crown — the signature shape inspired by the reference
  lotus:
    "M100 30 L122 78 L160 58 L150 112 C150 150 128 172 100 172 C72 172 50 150 50 112 L40 58 L78 78 Z",
  wave: "M30 120 C40 70 90 40 130 60 C170 80 170 130 140 160 C110 185 60 180 40 160 C32 150 28 136 30 120 Z",
  peak: "M100 36 L168 128 C170 160 140 176 100 176 C60 176 30 160 32 128 Z",
  orb: "M100 30 C150 30 172 70 172 105 C172 145 142 175 100 175 C58 175 28 145 28 105 C28 70 50 30 100 30 Z",
};

type Props = {
  tone?: BlobTone;
  shape?: BlobShape;
  className?: string;
  blur?: number;
};

/** Soft gradient shape with a gaussian blur — the core visual language of Soft Club. */
export function Blob({ tone = "rose", shape = "lotus", className = "", blur = 7 }: Props) {
  const id = useId().replace(/:/g, "");
  const [core, mid, edge] = TONES[tone];
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ overflow: "visible" }} aria-hidden="true">
      <defs>
        <radialGradient id={`g-${id}`} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor={core} />
          <stop offset="45%" stopColor={mid} />
          <stop offset="100%" stopColor={edge} />
        </radialGradient>
        <filter id={`f-${id}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <path d={SHAPES[shape]} fill={`url(#g-${id})`} filter={`url(#f-${id})`} />
    </svg>
  );
}
