const COLORS = {
  lilac: "#CBBEF0",
  peach: "#F8CDB5",
  rose: "#F2C1CD",
  sage: "#BFDCC4",
};

/** Large, very soft background glow (CSS blur — no clipping edges). */
export function Glow({ tone = "lilac", className = "" }: { tone?: keyof typeof COLORS; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-full ${className}`}
      style={{ background: `radial-gradient(circle, ${COLORS[tone]} 0%, transparent 70%)`, filter: "blur(40px)" }}
    />
  );
}
