import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button } from "@/components/ui/Button";
import { ORDER_BUMP, TRIAL, planById } from "@/data/plans";
import { money } from "@/lib/plan";
import { track } from "@/lib/analytics";

/**
 * Demo checkout. To go live, replace handleSubmit with a redirect to a
 * Stripe Payment Link / Checkout Session (see docs/FUNIL.md).
 */
export default function Checkout() {
  const navigate = useNavigate();
  const { state, update } = useFunnel();
  const [loading, setLoading] = useState(false);
  const plan = planById(state.plan);
  const total = TRIAL.price + (state.orderBump ? ORDER_BUMP.price : 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    track("purchase", { value: total, plan: plan.id, bump: state.orderBump });
    setTimeout(() => navigate(plan.id === "monthly" ? "/upgrade" : "/welcome"), 900);
  };

  const input = "w-full rounded-2xl border border-line bg-white px-5 py-4 outline-none focus:border-rose";

  return (
    <FunnelLayout>
      <div className="mb-6 rounded-2xl bg-butter/70 px-4 py-3 text-center text-xs text-ink/70">
        Demo mode — no payment is processed in this MVP.
      </div>
      <form onSubmit={handleSubmit} className="grid animate-fade-up gap-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="text-4xl">Checkout</h1>
          <div className="mt-8 space-y-3">
            <input
              required
              placeholder="First name"
              value={state.name}
              onChange={(e) => update({ name: e.target.value })}
              className={input}
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={state.email}
              onChange={(e) => update({ email: e.target.value })}
              className={input}
            />
          </div>

          <p className="mt-8 text-sm text-muted">Payment</p>
          <div className="mt-3 grid place-items-center rounded-2xl border border-dashed border-muted/40 bg-white/60 px-5 py-10 text-center text-sm text-muted">
            Stripe payment form goes here
            <span className="mt-1 text-xs">Card · Apple Pay · Google Pay · iDEAL</span>
          </div>

          {/* Order bump */}
          <label className="mt-6 flex cursor-pointer gap-4 rounded-3xl border-2 border-dashed border-rose/60 bg-blush/40 p-5">
            <input
              type="checkbox"
              checked={state.orderBump}
              onChange={(e) => update({ orderBump: e.target.checked })}
              className="mt-1 h-5 w-5 accent-[#1F1A24]"
            />
            <span>
              <span className="block">
                Yes, add the <strong className="font-medium">{ORDER_BUMP.name}</strong> for {money(ORDER_BUMP.price)}
              </span>
              <span className="mt-1 block text-sm text-muted">{ORDER_BUMP.description}</span>
            </span>
          </label>
        </div>

        <aside className="card h-fit p-6">
          <p className="text-lg">Order summary</p>
          <div className="mt-5 space-y-3 text-sm">
            <Row label={TRIAL.name} value={money(TRIAL.price)} />
            {state.orderBump && <Row label={ORDER_BUMP.name} value={money(ORDER_BUMP.price)} />}
            <div className="border-t border-line pt-3">
              <Row label="Due today" value={money(total)} strong />
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            After 7 days: {plan.name} membership, {money(plan.price)}
            {plan.period}. Cancel anytime before.
          </p>
          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? "Processing…" : `Pay ${money(total)}`}
          </Button>
          <p className="mt-3 text-center text-xs text-muted">🔒 Encrypted · Secure checkout</p>
        </aside>
      </form>
    </FunnelLayout>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between ${strong ? "text-base text-ink" : "text-muted"}`}>
      <span>{label}</span>
      <span className={strong ? "font-medium" : "text-ink"}>{value}</span>
    </div>
  );
}
