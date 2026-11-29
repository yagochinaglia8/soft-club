/** Glow score ring: rounded ring, number in Fraunces, progress in Rose on Line (brand book p.20). */
export function GlowRing({ value, label, size = 168 }: { value: number; label: string; size?: number }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E9E2DC" strokeWidth="7" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#E4A3B4"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${(Math.min(100, value) / 100) * c} ${c}`}
          className="transition-[stroke-dasharray] duration-700 ease-out"
        />
      </svg>
      <div className="text-center">
        <p className="font-display text-5xl font-light tabular-nums leading-none">{value}</p>
        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">{label}</p>
      </div>
    </div>
  );
}
