import { Link } from "react-router-dom";

/** Brand name — never translated, in any language. */
export const BRAND = "Soft Club Wellness";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B7A6E3" />
          <stop offset="1" stopColor="#E4A3B4" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="16" r="9" fill="url(#logo-g)" opacity=".85" />
      <circle cx="20" cy="16" r="9" fill="#FBE3D2" opacity=".85" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} translate="no" className="notranslate flex items-center gap-2 text-ink" aria-label={BRAND}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-medium tracking-tight sm:text-xl">soft club</span>
        <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.32em] text-muted">wellness</span>
      </span>
    </Link>
  );
}
