import { useEffect } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Blob } from "@/components/ui/Blob";
import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { buildPlan } from "@/lib/plan";
import { track } from "@/lib/analytics";
import { CountUp, Reveal } from "@/lib/motion";
import { fmt, useI18n } from "@/i18n";

export default function Plan() {
  const { t } = useI18n();
  const { state } = useFunnel();
  const plan = buildPlan(state.answers);

  useEffect(() => {
    track("view_offer", { step: "plan" });
  }, []);

  return (
    <FunnelLayout>
      <div className="stagger">
        <p className="eyebrow">{t.plan.eyebrow}</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
          {fmt(t.plan.title1, { name: state.name || t.plan.fallbackName })}
          <br />
          <Accent gradient>{t.plan.title2}</Accent>
        </h1>

        <div className="card mt-10 grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <p className="text-sm text-muted">{t.plan.today}</p>
            <p className="mt-1 text-6xl">
              <CountUp to={plan.softScore} />
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left animate-[grow_1.4s_ease-out_both] rounded-full bg-rose/70" style={{ width: `${plan.softScore}%` }} />
            </div>
          </div>
          <div>
            <p className="text-sm text-muted">{t.plan.potential}</p>
            <p className="mt-1 text-6xl">
              <CountUp to={plan.potential} duration={1800} />
              <span className="ml-2 inline-block animate-bounce text-lg text-mint">▲</span>
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div
                className="h-full origin-left animate-[grow_1.8s_.2s_ease-out_both] rounded-full bg-gradient-to-r from-lilac to-rose"
                style={{ width: `${plan.potential}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-muted sm:col-span-2">{t.plan.disclaimer}</p>
        </div>
      </div>

      <h2 className="mt-14 text-2xl">{t.plan.focusTitle}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {plan.focus.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}>
            <div className="group relative aspect-[4/5] overflow-hidden rounded-4xl bg-white shadow-soft">
              <Blob
                tone={p.tone}
                shape={p.shape}
                blur={7}
                className="absolute inset-0 h-full w-full translate-y-8 scale-110 transition-transform duration-1000 group-hover:scale-125"
              />
              <div className="relative p-5">
                <span className="text-xs text-muted">0{i + 1}</span>
                <p className="mt-1 text-xl">{t.pillars.items[p.id].name}</p>
                <p className="text-sm text-muted">{t.pillars.items[p.id].short}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <h2 className="mt-14 text-2xl">{fmt(t.plan.dayTitle, { minutes: plan.minutes })}</h2>
      <div className="mt-5 space-y-3">
        {plan.focus.map((p, i) => (
          <Reveal key={p.id} delay={i * 100} className="flex items-center justify-between rounded-3xl bg-white/80 px-6 py-4">
            <div>
              <p>{t.pillars.items[p.id].ritual}</p>
              <p className="text-xs text-muted">{t.pillars.items[p.id].name}</p>
            </div>
            <span className="text-sm text-muted">{p.minutes} min</span>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button to="/offer">
          {t.plan.cta} <Arrow />
        </Button>
        <span className="text-sm text-muted">{t.plan.note}</span>
      </div>
    </FunnelLayout>
  );
}
