import { useEffect } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Media";
import { PdfCover } from "@/components/ui/PdfCover";
import { Accent } from "@/components/ui/Accent";
import { Icon } from "@/components/ui/Icon";
import { FoundingCountdown } from "@/components/ui/Countdown";
import { BONUSES, PLANS, TRIAL_DAYS, TRIAL_PRICE } from "@/data/plans";
import { useAnalysisTimer } from "@/lib/urgency";
import { track } from "@/lib/analytics";
import { Reveal } from "@/lib/motion";
import { fmt, useI18n } from "@/i18n";

/**
 * The offer: everything she gets for €7 (stacked, with honest reference values),
 * 3 bonuses that are only included while her 20-minute timer runs, the refund promise,
 * and what happens after the 3 days (monthly or lifetime).
 */
export default function Offer() {
  const { t, money } = useI18n();
  const { state, update } = useFunnel();
  const timer = useAnalysisTimer();

  useEffect(() => {
    track("view_offer", { step: "offer" });
  }, []);

  const stack = t.offer.stack;
  const stackTotal = stack.reduce((a, s) => a + s.value, 0) + (timer.active ? t.bonuses.items.reduce((a, b) => a + b.value, 0) : 0);

  return (
    <FunnelLayout timer>
      <div className="stagger">
        <p className="eyebrow">{t.offer.eyebrow}</p>
        <h1 className="mt-3 text-[2.3rem] leading-[1.05] [text-wrap:balance] sm:text-5xl">
          {t.offer.title1} <Accent>{t.offer.title2}</Accent>
        </h1>
        <p className="mt-3 max-w-[36ch] text-muted">{fmt(t.offer.text, { days: TRIAL_DAYS })}</p>
      </div>

      {/* Photo routine preview strip */}
      <Reveal className="-mx-4 mt-7 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="relative w-[42%] shrink-0 sm:w-[24%]">
            <Photo file={`routines/face-wake-${n}.jpg`} ratio="4:5" tone={(["rose", "peach", "lilac", "sage"] as const)[n - 1]} className="aspect-[4/5] rounded-3xl" />
            <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[11px]">{fmt(t.photoRoutine.stepLabel, { n, total: 4 })}</span>
          </div>
        ))}
      </Reveal>

      {/* The stack */}
      <Reveal className="mt-6 rounded-[2rem] bg-white/85 p-6 shadow-soft sm:p-8">
        <h2 className="text-2xl">{t.offer.whatYouGet}</h2>
        <ul className="mt-5 divide-y divide-line">
          {stack.map((s) => (
            <li key={s.title} className="flex items-start gap-3 py-3.5">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-snug">{s.title}</span>
                <span className="block text-xs leading-relaxed text-muted">{s.text}</span>
              </span>
              <s className="shrink-0 text-sm text-muted">{money(s.value)}</s>
            </li>
          ))}
        </ul>

        {/* Bonuses tied to the timer */}
        <div className={`mt-4 rounded-3xl p-4 transition-opacity ${timer.active ? "bg-[linear-gradient(120deg,#EEE8FB,#FBE3EA)]" : "bg-shell opacity-60"}`}>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Icon name="clock" className="h-4 w-4" /> {timer.active ? t.bonuses.activeTitle : t.bonuses.goneTitle}
          </p>
          <ul className="mt-3 space-y-3">
            {BONUSES.map((id, i) => {
              const b = t.bonuses.items[i];
              return (
                <li key={id} className="flex items-center gap-3">
                  <PdfCover title={b.title} tag={t.bonuses.format} mini className="w-11 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[15px] leading-snug ${timer.active ? "" : "line-through"}`}>{b.title}</span>
                    <span className="block text-xs text-muted">{b.text}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs">
                    <s className="block text-muted">{money(b.value)}</s>
                    <span className="font-semibold">{timer.active ? t.bonuses.free : "·"}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="text-xs text-muted">{t.offer.totalValue}</p>
            <s className="text-lg text-muted">{money(stackTotal)}</s>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted">{t.offer.today}</p>
            <p className="font-display text-5xl font-light leading-none">{money(TRIAL_PRICE)}</p>
          </div>
        </div>
      </Reveal>

      {/* Promise */}
      <Reveal className="mt-6 flex gap-4 rounded-[2rem] border-2 border-mint/60 bg-sage/40 p-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink">
          <Icon name="heart" className="h-5 w-5" />
        </span>
        <div>
          <p className="text-lg">{t.offer.promiseTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{fmt(t.offer.promise, { days: TRIAL_DAYS })}</p>
        </div>
      </Reveal>

      {/* After the trial */}
      <h2 className="mt-10 text-2xl">{fmt(t.offer.after, { days: TRIAL_DAYS })}</h2>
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
                <span className="text-base text-muted">{p.period === "month" ? t.pricing.month : t.pricing.once}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{p.perDay ? fmt(t.pricing.perDay, { value: money(p.perDay) }) : copy.note}</p>
            </button>
          );
        })}
      </div>
      <FoundingCountdown className="mt-5" />

      <div className="sticky bottom-[calc(12px+env(safe-area-inset-bottom,0px))] z-20 mt-10 sm:static">
        <Button to="/checkout" variant="glow" className="w-full shadow-soft sm:w-auto" onClick={() => track("initiate_checkout", { plan: state.plan })}>
          {fmt(t.offer.cta, { price: money(TRIAL_PRICE) })} <Arrow />
        </Button>
      </div>
    </FunnelLayout>
  );
}
