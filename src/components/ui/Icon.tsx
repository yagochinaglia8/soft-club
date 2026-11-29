/** Line icons — 1.5px stroke, round caps, no fill (brand book p.20). */
const PATHS = {
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
  heart: "M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  sun: "M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  moon: "M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5z",
  drop: "M12 3.5c1.6 3 6 5.8 6 10.5a6 6 0 0 1-12 0c0-4.7 4.4-7.5 6-10.5z",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** The drop as a bullet / progress marker (outline = to do, filled = done). */
export function DropDot({ done = false, className = "h-4 w-4" }: { done?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.5c1.7 3.2 6.5 6.2 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 8.7 10.3 5.7 12 2.5z"
        fill={done ? "#E4A3B4" : "none"}
        stroke={done ? "#E4A3B4" : "#E4A3B4"}
        strokeWidth="1.5"
      />
    </svg>
  );
}
