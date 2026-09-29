import { useEffect } from "react";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Blob } from "@/components/ui/Blob";
import { Button, Arrow } from "@/components/ui/Button";
import { buildPlan } from "@/lib/plan";
import { track } from "@/lib/analytics";

export default function Plan() {
  const { state } = useFunnel();
  const plan = buildPlan(state.answers);
  const name = state.name || "there";

  useEffect(() => track("view_offer", { step: "plan" }), []);

  return (
    <FunnelLayout>
      <div className="animate-fade-up">
        <p className="eyebrow">Your personal plan</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
          {name}, here’s your
          <br /> Soft Plan
        </h1>

        {/* Score now vs potential */}
        <div className="card mt-10 grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <p className="text-sm text-muted">Your Soft Score today</p>
            <p className="mt-1 text-6xl">{plan.softScore}</p>
            <div className="mt-4 h-2 rounded-full bg-line">
              <div className="h-full rounded-full bg-rose/70" style={{ width: `${plan.softScore}%` }} />
            </div>
          </div>
          <div>
            <p className="text-sm text-muted">Your potential in 4 weeks</p>
            <p className="mt-1 text-6xl">
              {plan.potential}
              <span className="ml-2 text-lg text-mint">▲</span>
            </p>
            <div className="mt-4 h-2 rounded-full bg-line">
              <div className="h-full rounded-full bg-gradient-to-r from-lilac to-rose" style={{ width: `${plan.potential}%` }} />
            </div>
          </div>
          <p className="text-xs text-muted sm:col-span-2">
            Soft Score is a wellbeing indicator based on your answers about sleep, energy and movement — not a medical measure.
          </p>
        </div>

        {/* Focus pillars */}
        <h2 className="mt-14 text-2xl">Your 3 focus pillars</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {plan.focus.map((p, i) => (
            <div key={p.id} className="relative aspect-[4/5] overflow-hidden rounded-4xl bg-white shadow-soft">
              <Blob tone={p.tone} shape={p.shape} blur={7} className="absolute inset-0 h-full w-full translate-y-8 scale-110" />
              <div className="relative p-5">
                <span className="text-xs text-muted">0{i + 1}</span>
                <p className="mt-1 text-xl">{p.name}</p>
                <p className="text-sm text-muted">{p.short}</p>
              </div>
            </div>
          ))}
        </div>

        {/* First week */}
        <h2 className="mt-14 text-2xl">Your first day — {plan.minutes} minutes</h2>
        <div className="mt-5 space-y-3">
          {plan.focus.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-3xl bg-white/80 px-6 py-4">
              <div>
                <p>{p.ritual}</p>
                <p className="text-xs text-muted">{p.name}</p>
              </div>
              <span className="text-sm text-muted">{p.minutes} min</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button to="/offer">
            Start my Soft Plan <Arrow />
          </Button>
          <span className="text-sm text-muted">7 days for €7 · cancel anytime</span>
        </div>
      </div>
    </FunnelLayout>
  );
}
