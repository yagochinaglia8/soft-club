import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button } from "@/components/ui/Button";
import { ORDER_BUMP_PRICE, TRIAL_PRICE, planById } from "@/data/plans";
import { track } from "@/lib/analytics";
import { fmt, useI18n } from "@/i18n";

/**
 * Demo checkout. To go live, replace handleSubmit with a redirect to a
 * Stripe Payment Link / Checkout Session (see docs/FUNIL.md).
 */
export default function Checkout() {
  const navigate = useNavigate();
  const { t, money, locale } = useI18n();
  const { state, update } = useFunnel();
  const [loading, setLoading] = useState(false);
  const plan = planById(state.plan);
  const total = TRIAL_PRICE + (state.orderBump ? ORDER_BUMP_PRICE : 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    track("purchase", { value: total, plan: plan.id, bump: state.orderBump });
    setTimeout(() => navigate(plan.id === "monthly" ? "/upgrade" : "/welcome"), 900);
  };

  const input = "w-full rounded-2xl border border-line bg-white px-5 py-4 outline-none transition focus:border-rose focus:shadow-soft";

  return (
    <FunnelLayout>
      <div className="mb-6 rounded-2xl bg-butter/70 px-4 py-3 text-center text-xs text-ink/70">{t.checkout.demo}</div>
      <form onSubmit={handleSubmit} className="stagger grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="text-4xl">{t.checkout.title}</h1>
          <div className="mt-8 space-y-3">
            <input
              id="checkout-name"
              required
              placeholder={t.quiz.name}
              value={state.name}
              onChange={(e) => update({ name: e.target.value })}
              className={input}
            />
            <input
              id="checkout-email"
              required
              type="email"
              placeholder={t.quiz.email}
              value={state.email}
              onChange={(e) => update({ email: e.target.value })}
              className={input}
            />
          </div>

          <p className="mt-8 text-sm text-muted">{t.checkout.payment}</p>
          <div className="mt-3 grid place-items-center rounded-2xl border border-dashed border-muted/40 bg-white/60 px-5 py-10 text-center text-sm text-muted">
            {t.checkout.paymentSlot}
            <span className="mt-1 text-xs">{t.checkout.paymentMethods}</span>
          </div>

          <label
            className={`mt-6 flex cursor-pointer gap-4 rounded-3xl border-2 border-dashed p-5 transition-all duration-300 ${
              state.orderBump ? "border-rose bg-blush/70" : "border-rose/60 bg-blush/40 hover:bg-blush/60"
            }`}
          >
            <input
              id="checkout-bump"
              type="checkbox"
              checked={state.orderBump}
              onChange={(e) => update({ orderBump: e.target.checked })}
              className="mt-1 h-5 w-5 accent-[#1F1A24]"
            />
            <span>
              <span className="block">{fmt(t.checkout.bump, { name: t.offerNames.bump, price: money(ORDER_BUMP_PRICE) })}</span>
              <span className="mt-1 block text-sm text-muted">{t.offerNames.bumpDesc}</span>
            </span>
          </label>
        </div>

        <aside className="card h-fit p-6">
          <p className="text-lg">{t.checkout.summary}</p>
          <div className="mt-5 space-y-3 text-sm">
            <Row label={t.offerNames.trial} value={money(TRIAL_PRICE)} />
            {state.orderBump && <Row label={t.offerNames.bump} value={money(ORDER_BUMP_PRICE)} />}
            <div className="border-t border-line pt-3">
              <Row label={t.checkout.dueToday} value={money(total)} strong />
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {fmt(t.checkout.after, {
              plan: locale === "en" ? t.pricing.plans[plan.id].name : t.pricing.plans[plan.id].name.toLowerCase(),
              price: money(plan.price),
              period: plan.period === "month" ? t.pricing.month : t.pricing.year,
            })}
          </p>
          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? t.checkout.processing : fmt(t.checkout.pay, { price: money(total) })}
          </Button>
          <p className="mt-3 text-center text-xs text-muted">🔒 {t.checkout.secure}</p>
        </aside>
      </form>
    </FunnelLayout>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? "text-base text-ink" : "text-muted"}`}>
      <span>{label}</span>
      <span className={`tabular-nums ${strong ? "font-medium" : "text-ink"}`}>{value}</span>
    </div>
  );
}
