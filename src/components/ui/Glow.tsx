const COLORS = {
  lilac: "#CBBEF0",
  peach: "#F8CDB5",
  rose: "#F2C1CD",
  sage: "#BFDCC4",
};

/** Large, very soft background glow — a radial gradient only (no CSS blur filter, which is costly to animate). */
export function Glow({ tone = "lilac", className = "" }: { tone?: keyof typeof COLORS; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-full ${className}`}
      style={{ background: `radial-gradient(circle, ${COLORS[tone]} 0%, ${COLORS[tone]}66 35%, transparent 68%)` }}
    />
  );
}
