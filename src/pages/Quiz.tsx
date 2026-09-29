import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { QUIZ } from "@/data/quiz";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button, Arrow } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

const TOTAL = QUIZ.length + 1; // questions + email step

export default function Quiz() {
  const navigate = useNavigate();
  const { state, update } = useFunnel();
  const [step, setStep] = useState(0);

  useEffect(() => track("quiz_start"), []);

  const isEmailStep = step === QUIZ.length;
  const q = QUIZ[step];
  const selected = q ? state.answers[q.id] ?? [] : [];

  const choose = (optId: string) => {
    if (!q) return;
    let next: string[];
    if (q.multi) {
      next = selected.includes(optId) ? selected.filter((s) => s !== optId) : [...selected, optId];
    } else {
      next = [optId];
    }
    update({ answers: { ...state.answers, [q.id]: next } });
    if (!q.multi) setTimeout(() => setStep((s) => s + 1), 220);
  };

  const submitEmail = (e: FormEvent) => {
    e.preventDefault();
    track("quiz_complete");
    track("lead", { email: state.email });
    navigate("/plan");
  };

  return (
    <FunnelLayout
      top={
        <div className="flex items-center gap-4">
          <button
            onClick={() => (step === 0 ? navigate("/") : setStep(step - 1))}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/70 text-muted hover:text-ink"
            aria-label="Back"
          >
            ‹
          </button>
          <ProgressBar value={((step + 1) / TOTAL) * 100} />
          <span className="shrink-0 text-xs text-muted">
            {step + 1}/{TOTAL}
          </span>
        </div>
      }
    >
      {!isEmailStep && q && (
        <div key={q.id} className="animate-fade-up pt-8">
          <h1 className="text-3xl leading-tight sm:text-5xl">{q.title}</h1>
          {q.subtitle && <p className="mt-3 text-muted">{q.subtitle}</p>}

          <div className={`mt-10 grid gap-3 ${q.options.length === 4 && !q.multi ? "sm:grid-cols-2" : ""}`}>
            {q.options.map((o) => {
              const active = selected.includes(o.id);
              return (
                <button
                  key={o.id}
                  onClick={() => choose(o.id)}
                  className={`flex items-center gap-4 rounded-3xl border px-6 py-5 text-left text-lg transition-all ${
                    active
                      ? "border-ink bg-ink text-cream"
                      : "border-white/70 bg-white/70 hover:border-rose/60 hover:bg-white"
                  }`}
                >
                  {o.emoji && <span className="text-2xl">{o.emoji}</span>}
                  <span className="flex-1">{o.label}</span>
                  {q.multi && (
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border text-xs ${
                        active ? "border-cream bg-cream text-ink" : "border-muted/40"
                      }`}
                    >
                      {active ? "✓" : ""}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {q.multi && (
            <Button className="mt-8 w-full sm:w-auto" disabled={selected.length === 0} onClick={() => setStep(step + 1)}>
              Continue <Arrow />
            </Button>
          )}
        </div>
      )}

      {isEmailStep && (
        <form onSubmit={submitEmail} className="animate-fade-up pt-8">
          <p className="eyebrow">Almost there</p>
          <h1 className="mt-3 text-3xl leading-tight sm:text-5xl">Your Soft Plan is ready ✨</h1>
          <p className="mt-3 text-muted">Where should we send it? You’ll also get your first ritual today.</p>
          <div className="mt-10 space-y-3">
            <input
              required
              placeholder="First name"
              value={state.name}
              onChange={(e) => update({ name: e.target.value })}
              className="w-full rounded-3xl border border-white/70 bg-white/80 px-6 py-5 text-lg outline-none focus:border-rose"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={state.email}
              onChange={(e) => update({ email: e.target.value })}
              className="w-full rounded-3xl border border-white/70 bg-white/80 px-6 py-5 text-lg outline-none focus:border-rose"
            />
          </div>
          <Button type="submit" className="mt-8 w-full sm:w-auto">
            See my plan <Arrow />
          </Button>
          <p className="mt-4 text-xs text-muted">We respect your inbox. Unsubscribe anytime.</p>
        </form>
      )}
    </FunnelLayout>
  );
}
