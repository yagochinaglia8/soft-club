import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { Glow } from "@/components/ui/Glow";

/** Minimal, distraction-free layout used by every funnel step. */
export function FunnelLayout({ children, top }: { children: ReactNode; top?: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Glow tone="lilac" className="absolute -left-40 -top-40 h-[520px] w-[520px]" />
      <Glow tone="peach" className="absolute -bottom-52 -right-40 h-[560px] w-[560px]" />
      <header className="relative z-10 mx-auto flex max-w-3xl items-center justify-between px-4 py-6 sm:px-6">
        <Logo />
        <span className="text-xs text-muted">🔒 Secure & private</span>
      </header>
      {top && <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">{top}</div>}
      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6">{children}</main>
    </div>
  );
}
