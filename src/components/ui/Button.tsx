import { Link } from "react-router-dom";
import type { ReactNode, ButtonHTMLAttributes, MouseEventHandler } from "react";

type Variant = "primary" | "ghost" | "soft" | "glow";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold tracking-[0.01em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary: "btn-shine bg-ink text-cream hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-glow active:translate-y-0",
  ghost: "border border-ink/15 bg-white/50 text-ink hover:-translate-y-0.5 hover:bg-white",
  soft: "bg-blush text-ink hover:-translate-y-0.5 hover:bg-rose/60",
  // Gradient Glow — the main conversion button of a page (one per page)
  glow: "btn-shine bg-glow text-ink shadow-glow hover:-translate-y-0.5 hover:brightness-[1.03]",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  to?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ children, variant = "primary", to, className = "", ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls} onClick={rest.onClick as unknown as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
