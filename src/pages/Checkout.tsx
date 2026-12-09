import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button } from "@/components/ui/Button";
import { PdfCover } from "@/components/ui/PdfCover";
import { BONUSES, ORDER_BUMP_PRICE, TRIAL_PRICE, planById } from "@/data/plans";
import { track } from "@/lib/analytics";
import { pad, splitTime, useAnalysisTimer } from "@/lib/urgency";
import { fmt, useI18n } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

/**
 * Demo checkout. To go live, replace handleSubmit with a redirect to a
 * Stripe Checkout Session (see docs/FUNIL.md).
 */
export default function Checkout() {
  const navigate = useNavigate();
  const { t, money, locale } = useI18n();
  const { state, update } = useFunnel();
  const [loading, setLoading] = useState(false);
  const bonus = useAnalysisTimer();
  const plan = planById(state.plan);
  const bumpPrice = bonus.bumpPrice;
  const total = TRIAL_PRICE + (state.orderBump ? bumpPrice : 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    track("purchase", { value: total, plan: plan.id, bump: state.orderBump, bumpPrice, bonuses: bonus.active });
    if (state.orderBump && !state.owned.includes("map")) update({ owned: [...state.owned, "map"] });
    setTimeout(() => navigate(plan.id === "monthly" ? "/upgrade" : "/welcome"), 900);
  };

  const input = "w-full rounded-2xl border border-line bg-white px-5 py-4 text-base outline-none transition focus:border-rose focus:shadow-soft";
  const planName = locale === "en" ? t.pricing.plans[plan.id].name : t.pricing.plans[plan.id].name.toLowerCase();
  const left = splitTime(bonus.left);

  return (
    <FunnelLayout timer>
      <div className="mb-6 rounded-2xl bg-butter/70 px-4 py-3 text-center text-xs text-ink/70">{t.checkout.demo}</div>
      <form onSubmit={handleSubmit} className="stagger grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <div className="min-w-0">
          <h1 className="text-4xl">{t.checkout.title}</h1>
          <div className="mt-6 space-y-3">
            <input id="checkout-name" required autoComplete="given-name" placeholder={t.analysis.name} value={state.name} onChange={(e) => update({ name: e.target.value })} className={input} />
            <input id="checkout-email" required type="email" autoComplete="email" inputMode="email" placeholder={t.analysis.email} value={state.email} onChange={(e) => update({ email: e.target.value })} className={input} />
          </div>

          <p className="mt-8 text-sm text-muted">{t.checkout.payment}</p>
          <div className="mt-3 grid place-items-center rounded-2xl border border-dashed border-muted/40 bg-white/60 px-5 py-10 text-center text-sm text-muted">
            {t.checkout.paymentSlot}
            <span className="mt-1 text-xs">{t.checkout.paymentMethods}</span>
          </div>

          {/* ORDER BUMP — a simple PDF to raise the average order value */}
          <label
            className={`relative mt-6 block cursor-pointer overflow-hidden rounded-[1.75rem] border-2 border-dashed p-4 transition-all duration-300 sm:p-5 ${
              state.orderBump ? "border-rose bg-blush/70 shadow-soft" : "border-rose/60 bg-blush/35 hover:bg-blush/55"
            }`}
          >
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[11px] text-cream">✦ {t.checkout.bumpBadge}</span>
            <span className="flex gap-4">
              <PdfCover title={t.offerNames.bump} tag={t.offerNames.bumpFormat} className="w-16 self-start sm:w-20" />
              <span className="min-w-0">
                <span className="flex items-start gap-3">
                  <input
                    id="checkout-bump"
                    type="checkbox"
                    checked={state.orderBump}
                    onChange={(e) => update({ orderBump: e.target.checked })}
                    className="mt-1 h-5 w-5 shrink-0 accent-[#1F1A24]"
                  />
                  <span className="text-[15px] font-medium leading-snug">
                    {fmt(t.checkout.bump, { name: `${t.offerNames.bump} (${t.offerNames.bumpFormat})`, price: money(bumpPrice) })}
                  </span>
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{t.offerNames.bumpDesc}</span>
                {bonus.active && (
                  <span className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                    <s className="text-muted">{money(ORDER_BUMP_PRICE)}</s>
                    <span className="font-medium text-ink">{money(bumpPrice)}</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-ink px-1.5 py-0.5 text-[11px] tabular-nums text-cream"><Icon name="clock" className="h-3 w-3" />
                      {pad(left.m)}:{pad(left.s)}
                    </span>
                  </span>
                )}
              </span>
            </span>
          </label>
        </div>

        <aside className="card h-fit p-6">
          <p className="text-lg">{t.checkout.summary}</p>
          <div className="mt-5 space-y-3 text-sm">
            <Row label={t.offerNames.trial} value={money(TRIAL_PRICE)} />
            {bonus.active &&
              BONUSES.map((id, i) => <Row key={id} label={`${t.bonuses.label}: ${t.bonuses.items[i].title}`} value={t.bonuses.free} />)}
            {state.orderBump && <Row label={`${t.offerNames.bump} (${t.offerNames.bumpFormat})`} value={money(bumpPrice)} />}
            <div className="border-t border-line pt-3">
              <Row label={t.checkout.dueToday} value={money(total)} strong />
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {fmt(t.checkout.after, { plan: planName, price: money(plan.price), period: plan.period === "month" ? t.pricing.month : t.pricing.once })}
          </p>
          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? t.checkout.processing : fmt(t.checkout.pay, { price: money(total) })}
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted"><Icon name="lock" className="h-3.5 w-3.5" /> {t.checkout.secure}</p>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-muted"><Icon name="heart" className="h-3.5 w-3.5" /> {t.pricing.guarantee}</p>
        </aside>
      </form>
    </FunnelLayout>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? "text-base text-ink" : "text-muted"}`}>
      <span>{label}</span>
      <span className={`shrink-0 tabular-nums ${strong ? "font-medium" : "text-ink"}`}>{value}</span>
    </div>
  );
}
