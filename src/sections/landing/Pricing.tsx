import { PLANS, TRIAL, MEMBERSHIP_FEATURES } from "@/data/plans";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, Arrow } from "@/components/ui/Button";
import { Blob } from "@/components/ui/Blob";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-24">
      <div className="container-soft">
        <SectionHeading
          eyebrow="Membership"
          title={
            <>
              Less than a coffee.
              <br /> More than a cream.
            </>
          }
          aside={`Start with the ${TRIAL.name} for €${TRIAL.price}. Keep going only if you love it.`}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-4xl bg-ink p-8 text-cream lg:row-span-1">
            <Blob tone="rose" shape="lotus" blur={7} className="absolute -bottom-16 -right-16 h-64 w-64 opacity-90" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/60">Start here</p>
            <h3 className="mt-6 text-3xl">{TRIAL.name}</h3>
            <p className="mt-2 text-5xl">€{TRIAL.price}</p>
            <p className="relative mt-4 max-w-[16rem] text-sm leading-relaxed text-cream/70">
              7 days of full access to feel the difference. Then continue with the plan you choose.
            </p>
            <Button to="/quiz" variant="soft" className="relative mt-10">
              Take the quiz <Arrow />
            </Button>
          </div>

          {PLANS.map((p) => (
            <div key={p.id} className={`card relative p-8 ${p.highlight ? "ring-2 ring-rose/50" : ""}`}>
              {p.highlight && (
                <span className="absolute right-6 top-6 rounded-full bg-blush px-3 py-1 text-xs">{p.highlight}</span>
              )}
              <p className="text-xs uppercase tracking-[0.2em] text-muted">{p.name}</p>
              <p className="mt-6 text-5xl">
                €{p.price}
                <span className="text-lg text-muted">{p.period}</span>
              </p>
              <p className="mt-1 text-sm text-muted">
                {p.perDay} · {p.note}
              </p>
              <ul className="mt-8 space-y-3 text-[15px]">
                {MEMBERSHIP_FEATURES.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-lilac to-rose" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
