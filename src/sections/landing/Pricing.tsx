import { PLANS, TRIAL_PRICE } from "@/data/plans";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { FoundingCountdown } from "@/components/ui/Countdown";
import { Reveal } from "@/lib/motion";
import { fmt, useI18n } from "@/i18n";

export function Pricing() {
  const { t, money } = useI18n();
  return (
    <section id="pricing" className="scroll-mt-24 py-20 lg:py-32">
      <div className="container-soft">
        <SectionHeading
          eyebrow={t.pricing.eyebrow}
          title1={t.pricing.title1}
          title2={t.pricing.title2}
          aside={fmt(t.pricing.aside, { price: money(TRIAL_PRICE) })}
        />

        <FoundingCountdown className="mb-6 rounded-2xl bg-blush/50 px-4 py-3" />

        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal className="relative overflow-hidden rounded-4xl bg-ink p-7 text-cream sm:p-8">
            <Blob tone="rose" shape="lotus" blur={8} className="absolute -bottom-16 -right-16 h-64 w-64 animate-breathe opacity-90" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/60">{t.pricing.startHere}</p>
            <h3 className="mt-6 text-3xl">{t.offerNames.trial}</h3>
            <p className="mt-2 font-display text-5xl font-light">{money(TRIAL_PRICE)}</p>
            <p className="relative mt-4 max-w-[17rem] text-sm leading-relaxed text-cream/75">{t.pricing.trialText}</p>
            <p className="relative mt-5 flex items-center gap-2 text-sm">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-mint text-xs text-ink">✓</span>
              {t.pricing.guarantee}
            </p>
            <Button to="/analysis" variant="glow" className="relative mt-8 w-full sm:w-auto">
              {t.pricing.trialCta} <Arrow />
            </Button>
          </Reveal>

          {PLANS.map((p, i) => {
            const copy = t.pricing.plans[p.id];
            return (
              <Reveal
                key={p.id}
                delay={(i + 1) * 120}
                className={`card relative p-7 sm:p-8 ${copy.highlight ? "ring-2 ring-rose/50" : ""}`}
              >
                {copy.highlight && <span className="absolute right-6 top-6 rounded-full bg-blush px-3 py-1 text-xs">{copy.highlight}</span>}
                <p className="text-xs uppercase tracking-[0.2em] text-muted">{copy.name}</p>
                <p className="mt-6 font-display text-5xl font-light">
                  {money(p.price)}
                  <span className="text-lg text-muted">{p.period === "month" ? t.pricing.month : t.pricing.once}</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  {p.perDay ? `${fmt(t.pricing.perDay, { value: money(p.perDay) })} · ` : ""}
                  {copy.note}
                </p>
                <ul className="mt-7 space-y-3 text-[15px]">
                  {t.pricing.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-lilac to-rose" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
