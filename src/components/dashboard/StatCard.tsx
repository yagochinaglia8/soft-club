import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  unit,
  children,
  className = "",
}: {
  label: string;
  value: string;
  unit?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl bg-white p-4 shadow-sm ${className}`}>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl leading-none">
        {value}
        {unit && <span className="ml-1 text-sm text-muted">{unit}</span>}
      </p>
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}

export function Bars({ values, color = "bg-lilac/70" }: { values: number[]; color?: string }) {
  return (
    <div className="flex h-9 items-end gap-[3px]">
      {values.map((h, i) => (
        <span key={i} className={`flex-1 rounded-full ${color}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

export function Wave({ color = "text-rose" }: { color?: string }) {
  return (
    <svg viewBox="0 0 120 30" className={`h-8 w-full ${color}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 22 C 18 26, 26 8, 44 12 S 74 28, 92 12 L 118 6" strokeLinecap="round" />
      <circle cx="118" cy="6" r="3" fill="currentColor" />
    </svg>
  );
}
