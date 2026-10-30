import { useEffect } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { PLANS, TRIAL_PRICE } from "@/data/plans";
import { buildPlan } from "@/lib/plan";
import { track } from "@/lib/analytics";
import { fmt, useI18n } from "@/i18n";

export default function Offer() {
  const { t, money } = useI18n();
  const { state, update } = useFunnel();
  const plan = buildPlan(state.answers);

  useEffect(() => {
    track("view_offer", { step: "offer" });
  }, []);

  return (
    <FunnelLayout>
      <div className="stagger">
        <div className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-blush via-cream to-lavender p-8 sm:p-10">
          <Blob tone="rose" shape="lotus" blur={6} className="absolute -right-8 -top-4 h-56 w-56 animate-breathe" />
          <p className="eyebrow relative">
            {t.offer.yourPlan}: {plan.focus.map((p) => t.pillars.items[p.id].name).join(" · ")}
          </p>
          <h1 className="relative mt-4 max-w-md text-4xl leading-tight sm:text-5xl">
            {fmt(t.offer.title, { trial: t.offerNames.trial })}
          </h1>
          <p className="relative mt-3 max-w-md text-muted">{t.offer.text}</p>
          <p className="relative mt-8 text-6xl">
            {money(TRIAL_PRICE)}
            <span className="ml-2 text-lg text-muted">{t.offer.today}</span>
          </p>
        </div>

        <h2 className="mt-12 text-2xl">{t.offer.after}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {PLANS.map((p) => {
            const active = state.plan === p.id;
            const copy = t.pricing.plans[p.id];
            return (
              <button
                key={p.id}
                onClick={() => update({ plan: p.id })}
                className={`relative rounded-4xl border-2 p-6 text-left transition-all duration-300 ${
                  active ? "scale-[1.01] border-ink bg-white shadow-soft" : "border-transparent bg-white/60 hover:bg-white"
                }`}
              >
                {copy.highlight && (
                  <span className="absolute right-5 top-5 rounded-full bg-blush px-3 py-1 text-xs">{copy.highlight}</span>
                )}
                <span className={`grid h-5 w-5 place-items-center rounded-full border ${active ? "border-ink" : "border-muted/40"}`}>
                  {active && <span className="h-2.5 w-2.5 animate-pop rounded-full bg-ink" />}
                </span>
                <p className="mt-4 text-lg">{copy.name}</p>
                <p className="text-3xl">
                  {money(p.price)}
                  <span className="text-base text-muted">{p.period === "month" ? t.pricing.month : t.pricing.year}</span>
                </p>
                <p className="mt-1 text-sm text-muted">{fmt(t.pricing.perDay, { value: money(p.perDay) })}</p>
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {t.pricing.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[15px]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-xs">✓</span>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-4xl bg-white/70 p-6 text-sm text-muted">
          <p className="text-base text-ink">{t.offer.promiseTitle}</p>
          {t.offer.promise}
        </div>

        <div>
          <Button
            to="/checkout"
            className="mt-10 w-full sm:w-auto"
            onClick={() => track("initiate_checkout", { plan: state.plan })}
          >
            {t.offer.cta} <Arrow />
          </Button>
        </div>
      </div>
    </FunnelLayout>
  );
}
