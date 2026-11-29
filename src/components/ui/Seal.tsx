import { useId } from "react";
import { GotaGlow } from "./Logo";

/**
 * F · Circular seal (brand book p.10 / p.25).
 * Used for the Founding Member badge (on Butter) and product covers.
 */
export function Seal({ text, className = "h-28 w-28", bg = "bg-butter" }: { text: string; className?: string; bg?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <span translate="no" className={`notranslate relative inline-grid shrink-0 place-items-center rounded-full ${bg} ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_40s_linear_infinite] text-ink" aria-hidden="true">
        <defs>
          <path id={`c-${id}`} d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth=".8" />
        <text fontSize="8" letterSpacing="2.1" fill="currentColor" style={{ fontFamily: "Urbanist, sans-serif", fontWeight: 600 }}>
          <textPath href={`#c-${id}`}>{text}</textPath>
        </text>
      </svg>
      <GotaGlow className="h-[38%] w-[35%]" />
    </span>
  );
}
