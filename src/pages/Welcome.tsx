import { useState } from "react";
import { InstallSheet } from "@/components/app/InstallSheet";
import { GotaGlow } from "@/components/ui/Logo";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { Sparkle } from "@/components/ui/Sparkle";
import { Accent } from "@/components/ui/Accent";
import { fmt, useI18n } from "@/i18n";

export default function Welcome() {
  const { t, locale } = useI18n();
  const { state } = useFunnel();
  const [install, setInstall] = useState(false);
  const planName = locale === "de" ? t.pricing.plans[state.plan].name : t.pricing.plans[state.plan].name.toLowerCase();

  return (
    <FunnelLayout>
      <div className="stagger text-center">
        <div className="relative mx-auto h-56 w-56">
          <Blob tone="rose" shape="lotus" blur={6} className="absolute inset-0 animate-breathe" />
          <Sparkle className="absolute right-6 top-6 h-8 w-8 animate-spin text-white [animation-duration:8s]" />
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl">
          <Accent>{t.welcome.title}</Accent>
          {state.name ? `, ${state.name}` : ""}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {fmt(t.welcome.text, { plan: planName })}
          {state.orderBump && ` ${fmt(t.welcome.bump, { name: t.offerNames.bump })}`}
        </p>

        <ol className="mx-auto mt-10 max-w-md space-y-3 text-left">
          {t.welcome.next.map((n, i) => (
            <li key={n} className="flex items-start gap-4 rounded-3xl bg-white/80 p-5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lavender text-sm">{i + 1}</span>
              <span className="text-[15px]">{n}</span>
            </li>
          ))}
        </ol>

        <button onClick={() => setInstall(true)} className="mx-auto mt-6 flex w-full max-w-md items-center gap-4 rounded-3xl bg-ink p-5 text-left text-cream">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cream">
            <GotaGlow className="h-7 w-6" />
          </span>
          <span>
            <span className="block text-[15px]">{t.install.title}</span>
            <span className="block text-xs text-cream/70">{t.install.short}</span>
          </span>
        </button>
        <InstallSheet open={install} onClose={() => setInstall(false)} />

        <Button to="/app" className="mt-10">
          {t.welcome.cta} <Arrow />
        </Button>
      </div>
    </FunnelLayout>
  );
}
