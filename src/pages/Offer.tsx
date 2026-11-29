import { useEffect } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { FoundingCountdown, QuizBonusBar } from "@/components/ui/Countdown";
import { PLANS, TRIAL_PRICE } from "@/data/plans";
import { buildPlan } from "@/lib/plan";
import { track } from "@/lib/analytics";
import { fmt, useI18n } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

export default function Offer() {
  const { t, money } = useI18n();
  const { state, update } = useFunnel();
  const plan = buildPlan(state.answers);

  useEffect(() => {
    track("view_offer", { step: "offer" });
  }, []);

  return (
    <FunnelLayout top={<QuizBonusBar />}>
      <div className="stagger">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blush via-cream to-lavender p-6 sm:rounded-5xl sm:p-10">
          <Blob tone="rose" shape="lotus" blur={6} className="absolute -right-10 -top-6 h-44 w-44 animate-breathe sm:h-56 sm:w-56" />
          <p className="eyebrow relative">
            {t.offer.yourPlan}: {plan.focus.map((p) => t.pillars.items[p.id].name).join(" · ")}
          </p>
          <h1 className="relative mt-4 max-w-md text-[2.2rem] leading-tight sm:text-5xl">{fmt(t.offer.title, { trial: t.offerNames.trial })}</h1>
          <p className="relative mt-3 max-w-md text-muted">{t.offer.text}</p>
          <p className="relative mt-6 font-display text-6xl font-light">
            {money(TRIAL_PRICE)}
            <span className="ml-2 text-lg text-muted">{t.offer.today}</span>
          </p>
        </div>

        <div className="mt-6 flex gap-4 rounded-[2rem] border-2 border-mint/60 bg-sage/40 p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink"><Icon name="heart" className="h-5 w-5" /></span>
          <div>
            <p className="text-lg">{t.offer.promiseTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{t.offer.promise}</p>
          </div>
        </div>

        <h2 className="mt-10 text-2xl">{t.offer.whatYouGet}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {t.pricing.features.map((f) => (
            <li key={f} className="flex items-start gap-3 rounded-2xl bg-white/70 px-4 py-3 text-[15px]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-xs">✓</span>
              {f}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-2xl">{t.offer.after}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {PLANS.map((p) => {
            const active = state.plan === p.id;
            const copy = t.pricing.plans[p.id];
            return (
              <button
                key={p.id}
                onClick={() => update({ plan: p.id })}
                className={`relative rounded-[1.75rem] border-2 p-5 text-left transition-all duration-300 sm:p-6 ${
                  active ? "border-ink bg-white shadow-soft" : "border-transparent bg-white/60 hover:bg-white"
                }`}
              >
                {copy.highlight && <span className="absolute right-5 top-5 rounded-full bg-blush px-3 py-1 text-xs">{copy.highlight}</span>}
                <span className={`grid h-5 w-5 place-items-center rounded-full border ${active ? "border-ink" : "border-muted/40"}`}>
                  {active && <span className="h-2.5 w-2.5 animate-pop rounded-full bg-ink" />}
                </span>
                <p className="mt-3 text-lg">{copy.name}</p>
                <p className="font-display text-3xl">
                  {money(p.price)}
                  <span className="text-base text-muted">{p.period === "month" ? t.pricing.month : t.pricing.year}</span>
                </p>
                <p className="mt-1 text-sm text-muted">{fmt(t.pricing.perDay, { value: money(p.perDay) })}</p>
              </button>
            );
          })}
        </div>
        <FoundingCountdown className="mt-5" />

        <div className="sticky bottom-[calc(12px+env(safe-area-inset-bottom,0px))] mt-10 sm:static">
          <Button to="/checkout" variant="glow" className="w-full sm:w-auto" onClick={() => track("initiate_checkout", { plan: state.plan })}>
            {t.offer.cta} <Arrow />
          </Button>
        </div>
      </div>
    </FunnelLayout>
  );
}
