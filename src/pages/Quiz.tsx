import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { QUIZ } from "@/data/quiz";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button, Arrow } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { useI18n } from "@/i18n";
import { FoundingCountdown } from "@/components/ui/Countdown";

const TOTAL = QUIZ.length + 1; // questions + email step

export default function Quiz() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { state, update } = useFunnel();
  const [step, setStep] = useState(0);

  useEffect(() => {
    track("quiz_start");
  }, []);

  const isEmailStep = step === QUIZ.length;
  const q = QUIZ[step];
  const copy = q ? t.quiz.questions[q.id] : null;
  const selected = q ? state.answers[q.id] ?? [] : [];

  const choose = (optId: string) => {
    if (!q) return;
    const next = q.multi
      ? selected.includes(optId)
        ? selected.filter((s) => s !== optId)
        : [...selected, optId]
      : [optId];
    update({ answers: { ...state.answers, [q.id]: next } });
    if (!q.multi) setTimeout(() => setStep((s) => s + 1), 260);
  };

  const submitEmail = (e: FormEvent) => {
    e.preventDefault();
    // Starts the real quiz-bonus timer (cheaper PDF in the checkout for QUIZ_BONUS.minutes)
    if (!state.quizDoneAt) update({ quizDoneAt: Date.now() });
    track("quiz_complete");
    track("lead", { email: state.email });
    navigate("/plan");
  };

  const input =
    "w-full rounded-3xl border border-white/70 bg-white/80 px-6 py-5 text-lg outline-none transition focus:border-rose focus:bg-white focus:shadow-soft";

  return (
    <FunnelLayout
      top={
        <div className="flex items-center gap-4">
          <button
            onClick={() => (step === 0 ? navigate("/") : setStep(step - 1))}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/70 text-muted transition hover:-translate-x-0.5 hover:text-ink"
            aria-label={t.funnel.back}
          >
            ‹
          </button>
          <ProgressBar value={((step + 1) / TOTAL) * 100} />
          <span className="shrink-0 text-xs tabular-nums text-muted">
            {step + 1}/{TOTAL}
          </span>
        </div>
      }
    >
      {!isEmailStep && q && copy && (
        <div key={q.id} className="pt-6 sm:pt-8">
          <h1 className="animate-fade-up text-[1.9rem] leading-tight [text-wrap:balance] sm:text-5xl">{copy.title}</h1>
          {copy.subtitle && <p className="mt-3 animate-fade-up text-muted [animation-delay:.05s]">{copy.subtitle}</p>}

          <div className={`stagger mt-10 grid gap-3 ${q.options.length === 4 && !q.multi ? "sm:grid-cols-2" : ""}`}>
            {q.options.map((o) => {
              const active = selected.includes(o.id);
              const label = (copy.options as Record<string, string>)[o.id];
              return (
                <button
                  key={o.id}
                  onClick={() => choose(o.id)}
                  className={`flex min-h-[64px] items-center gap-4 rounded-3xl border px-5 py-4 text-left text-[17px] transition-all duration-300 sm:px-6 sm:py-5 sm:text-lg ${
                    active
                      ? "scale-[1.01] border-ink bg-ink text-cream shadow-soft"
                      : "border-white/70 bg-white/70 hover:-translate-y-0.5 hover:border-rose/60 hover:bg-white"
                  }`}
                >
                  {o.emoji && <span className="text-2xl">{o.emoji}</span>}
                  <span className="flex-1">{label}</span>
                  {q.multi && (
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border text-xs transition ${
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
            <Button className="sticky bottom-[calc(16px+env(safe-area-inset-bottom,0px))] mt-8 w-full shadow-soft sm:static sm:w-auto sm:shadow-none" disabled={selected.length === 0} onClick={() => setStep(step + 1)}>
              {t.quiz.continue} <Arrow />
            </Button>
          )}
        </div>
      )}

      {isEmailStep && (
        <form onSubmit={submitEmail} className="stagger pt-8">
          <p className="eyebrow text-rose">✓ {t.quiz.emailEyebrow}</p>
          <h1 className="mt-3 text-3xl leading-tight sm:text-5xl">{t.quiz.emailTitle}</h1>
          <p className="mt-3 text-muted">{t.quiz.emailText}</p>
          <div className="mt-10 space-y-3">
            <input
              id="quiz-name"
              required
              placeholder={t.quiz.name}
              value={state.name}
              onChange={(e) => update({ name: e.target.value })}
              className={input}
            />
            <input
              id="quiz-email"
              required
              type="email"
              placeholder={t.quiz.email}
              value={state.email}
              onChange={(e) => update({ email: e.target.value })}
              className={input}
            />
          </div>
          <div>
            <Button type="submit" className="mt-6 w-full sm:w-auto">
              {t.quiz.submit} <Arrow />
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted">{t.quiz.privacy}</p>
          <div className="mt-8 rounded-3xl bg-blush/50 p-4 text-sm">
            <p>{t.urgency.quizNudge}</p>
            <FoundingCountdown className="mt-3" />
          </div>
        </form>
      )}
    </FunnelLayout>
  );
}
