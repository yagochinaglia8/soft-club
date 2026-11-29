import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { Glow } from "@/components/ui/Glow";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

/** Minimal, distraction-free layout used by every funnel step. */
export function FunnelLayout({ children, top }: { children: ReactNode; top?: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Glow tone="lilac" className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-drift" />
      <Glow tone="peach" className="absolute -bottom-52 -right-40 h-[560px] w-[560px] animate-drift [animation-delay:-9s]" />
      <header className="relative z-10 mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-6 sm:px-6">
        <Logo size="sm" />
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs text-muted sm:inline-flex"><Icon name="lock" className="h-3.5 w-3.5" /> {t.funnel.secure}</span>
          <LanguageSwitcher />
        </div>
      </header>
      {top && <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">{top}</div>}
      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6">{children}</main>
    </div>
  );
}
