import { useId } from "react";
import { Link } from "react-router-dom";

/** Brand name — never translated, in any language (brand book p.13). */
export const BRAND = "Soft Club Wellness";

/** Drop outline: tip on 1 axis, shoulders, base circle (brand book p.09). */
export const DROP_PATH = "M50 4 C58 20 84 38 84 72 A34 34 0 1 1 16 72 C16 38 42 20 50 4 Z";

export type LogoTone = "color" | "ink" | "cream";

/**
 * The Gota Glow — the brand symbol.
 * color: on Cream, Shell, white or Ink only.
 * ink / cream: monochrome, for pastels, the Glow gradient and photos (brand book p.12).
 */
export function GotaGlow({ className = "h-8 w-8", tone = "color" }: { className?: string; tone?: LogoTone }) {
  const id = useId().replace(/:/g, "");
  if (tone !== "color") {
    return (
      <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
        <path d={DROP_PATH} fill={tone === "ink" ? "#1F1A24" : "#FAF7F4"} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`gg-${id}`} cx="50%" cy="62%" r="58%">
          <stop offset="0" stopColor="#B7A6E3" />
          <stop offset=".55" stopColor="#E4A3B4" />
          <stop offset="1" stopColor="#F0C7C2" />
        </radialGradient>
        <linearGradient id={`gt-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBE3D2" stopOpacity=".9" />
          <stop offset=".45" stopColor="#FBE3D2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={DROP_PATH} fill={`url(#gg-${id})`} />
      <path d={DROP_PATH} fill={`url(#gt-${id})`} />
      <ellipse cx="35" cy="74" rx="7.5" ry="11" transform="rotate(-18 35 74)" fill="#FFFFFF" opacity=".6" />
    </svg>
  );
}

/** Kept for older imports: the symbol alone. */
export function LogoMark({ className = "h-7 w-7", tone = "color" }: { className?: string; tone?: LogoTone }) {
  return <GotaGlow className={className} tone={tone} />;
}

type Size = "sm" | "md" | "lg";
const NAME: Record<Size, string> = { sm: "text-[22px]", md: "text-[24px] sm:text-[28px]", lg: "text-[44px] sm:text-[56px]" };
const DROP: Record<Size, string> = { sm: "h-[28px] w-[26px]", md: "h-[31px] w-[28px] sm:h-[36px] sm:w-[33px]", lg: "h-[50px] w-[46px] sm:h-[62px] sm:w-[56px]" };

/** Wordmark: "soft" upright + "club" italic in Fraunces, "WELLNESS" in spaced Urbanist (brand book p.09–11). */
export function Wordmark({ size = "md", tone = "color", tag = true }: { size?: Size; tone?: LogoTone; tag?: boolean }) {
  const color = tone === "cream" ? "text-cream" : "text-ink";
  return (
    <span translate="no" className={`notranslate inline-flex flex-col leading-none ${color} ${NAME[size]}`}>
      <span className="font-display font-normal tracking-[-0.01em]">
        soft <span className="italic">club</span>
      </span>
      {tag && (
        <span className="mt-[0.3em] font-sans font-medium uppercase leading-none tracking-[0.52em]" style={{ fontSize: "max(7px, 0.22em)" }}>
          wellness
        </span>
      )}
    </span>
  );
}

/**
 * Logo — A · horizontal (default) or B · stacked.
 * Protection area = half the drop height; symbol ≈ 92% of the name height; gap = 1/3 of the symbol.
 */
export function Logo({
  to = "/",
  size = "md",
  tone = "color",
  stacked = false,
}: {
  to?: string | null;
  size?: Size;
  tone?: LogoTone;
  stacked?: boolean;
}) {
  const inner = (
    <span className={`inline-flex ${stacked ? "flex-col items-center gap-2 text-center" : "items-center gap-[0.55rem]"}`}>
      <GotaGlow className={`${DROP[size]} shrink-0 ${stacked ? "" : "-mt-[0.35em]"}`} tone={tone} />
      <Wordmark size={size} tone={tone === "color" ? "color" : tone} />
    </span>
  );
  if (to === null) return <span aria-label={BRAND}>{inner}</span>;
  return (
    <Link to={to} aria-label={BRAND} className="inline-flex">
      {inner}
    </Link>
  );
}
