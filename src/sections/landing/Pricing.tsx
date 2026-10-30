import { PLANS, TRIAL_PRICE } from "@/data/plans";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";
import { Reveal } from "@/lib/motion";
import { fmt, useI18n } from "@/i18n";

export function Pricing() {
  const { t, money } = useI18n();
  return (
    <section id="pricing" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-soft">
        <SectionHeading
          eyebrow={t.pricing.eyebrow}
          title1={t.pricing.title1}
          title2={t.pricing.title2}
          aside={fmt(t.pricing.aside, { trial: t.offerNames.trial, price: money(TRIAL_PRICE) })}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal className="relative overflow-hidden rounded-4xl bg-ink p-8 text-cream">
            <Blob tone="rose" shape="lotus" blur={8} className="absolute -bottom-16 -right-16 h-64 w-64 animate-breathe opacity-90" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/60">{t.pricing.startHere}</p>
            <h3 className="mt-6 text-3xl">{t.offerNames.trial}</h3>
            <p className="mt-2 text-5xl">{money(TRIAL_PRICE)}</p>
            <p className="relative mt-4 max-w-[16rem] text-sm leading-relaxed text-cream/70">{t.pricing.trialText}</p>
            <Button to="/quiz" variant="soft" className="relative mt-10">
              {t.pricing.trialCta} <Arrow />
            </Button>
          </Reveal>

          {PLANS.map((p, i) => {
            const copy = t.pricing.plans[p.id];
            return (
              <Reveal
                key={p.id}
                delay={(i + 1) * 120}
                className={`card relative p-8 transition-transform duration-500 hover:-translate-y-1 ${copy.highlight ? "ring-2 ring-rose/50" : ""}`}
              >
                {copy.highlight && (
                  <span className="absolute right-6 top-6 rounded-full bg-blush px-3 py-1 text-xs">{copy.highlight}</span>
                )}
                <p className="text-xs uppercase tracking-[0.2em] text-muted">{copy.name}</p>
                <p className="mt-6 text-5xl">
                  {money(p.price)}
                  <span className="text-lg text-muted">{p.period === "month" ? t.pricing.month : t.pricing.year}</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  {fmt(t.pricing.perDay, { value: money(p.perDay) })} · {copy.note}
                </p>
                <ul className="mt-8 space-y-3 text-[15px]">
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
