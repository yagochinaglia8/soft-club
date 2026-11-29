import { useEffect } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Blob } from "@/components/ui/Blob";
import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { FoundingCountdown, QuizBonusBar } from "@/components/ui/Countdown";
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
    <FunnelLayout top={<QuizBonusBar />}>
      <div className="stagger">
        <p className="eyebrow">{t.plan.eyebrow}</p>
        <h1 className="mt-3 text-[2.2rem] leading-tight sm:text-5xl">
          {fmt(t.plan.title1, { name: state.name || t.plan.fallbackName })}
          <br />
          <Accent>{t.plan.title2}</Accent>
        </h1>

        <div className="card mt-8 grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <p className="text-sm text-muted">{t.plan.today}</p>
            <p className="mt-1 font-display text-6xl font-light">
              <CountUp to={plan.softScore} />
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left animate-[grow_1.4s_ease-out_both] rounded-full bg-rose/70" style={{ width: `${plan.softScore}%` }} />
            </div>
          </div>
          <div>
            <p className="text-sm text-muted">{t.plan.potential}</p>
            <p className="mt-1 font-display text-6xl font-light">
              <CountUp to={plan.potential} duration={1800} />
              <span className="ml-2 inline-block animate-bounce text-lg text-mint">▲</span>
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left animate-[grow_1.8s_.2s_ease-out_both] rounded-full bg-gradient-to-r from-lilac to-rose" style={{ width: `${plan.potential}%` }} />
            </div>
          </div>
          <p className="text-xs text-muted sm:col-span-2">{t.plan.disclaimer}</p>
        </div>
      </div>

      <Reveal className="mt-10 rounded-[2rem] bg-white/70 p-5 sm:p-6">
        <p className="text-lg">{t.plan.splitTitle}</p>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-line">
          <span className="h-full w-[70%] origin-left animate-[grow_1.4s_ease-out_both] bg-gradient-to-r from-blush to-rose" />
          <span className="h-full w-[30%] origin-left animate-[grow_1s_1s_ease-out_both] bg-gradient-to-r from-sage to-mint" />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>70% · {t.plan.splitFace}</span>
          <span>30% · {t.plan.splitBody}</span>
        </div>
      </Reveal>

      <h2 className="mt-12 text-2xl">{t.plan.focusTitle}</h2>
      <div className="-mx-4 mt-5 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
        {plan.focus.map((p, i) => (
          <Reveal key={p.id} delay={i * 120} className="w-[62%] shrink-0 snap-center sm:w-auto">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-4xl bg-white shadow-soft">
              <Blob tone={p.tone} shape={p.shape} blur={7} className="absolute inset-0 h-full w-full translate-y-8 scale-110 transition-transform duration-1000 group-hover:scale-125" />
              <div className="relative p-5">
                <span className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] ${p.skin ? "bg-blush" : "bg-sage"}`}>
                  {p.skin ? t.pillars.skinTag : t.pillars.bodyTag}
                </span>
                <p className="mt-3 text-lg leading-snug [overflow-wrap:anywhere] sm:text-xl">{t.pillars.items[p.id].name}</p>
                <p className="text-sm text-muted">{t.pillars.items[p.id].short}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <h2 className="mt-12 text-2xl">{fmt(t.plan.dayTitle, { minutes: plan.minutes })}</h2>
      <div className="mt-5 space-y-3">
        {plan.focus.map((p, i) => (
          <Reveal key={p.id} delay={i * 100} className="rounded-3xl bg-white/80 px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p>{t.pillars.items[p.id].ritual}</p>
                <p className="text-xs text-muted">{t.pillars.items[p.id].name}</p>
              </div>
              <span className="shrink-0 text-sm text-muted">{p.minutes} min</span>
            </div>
            <p className="mt-2 text-[13px] text-ink/80">
              <span className="text-muted">{t.plan.whyLabel}</span> {t.pillars.items[p.id].why}
            </p>
          </Reveal>
        ))}
      </div>

      <div className="sticky bottom-[calc(12px+env(safe-area-inset-bottom,0px))] mt-10 sm:static">
        <Button to="/offer" variant="glow" className="w-full sm:w-auto">
          {t.plan.cta} <Arrow />
        </Button>
      </div>
      <p className="mt-3 text-center text-sm text-muted sm:text-left">{t.plan.note}</p>
      <FoundingCountdown className="mt-6" />
    </FunnelLayout>
  );
}
