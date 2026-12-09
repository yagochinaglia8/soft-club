import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { QUESTIONS, STEPS } from "@/data/analysis";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button, Arrow } from "@/components/ui/Button";
import { GotaGlow } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { ExitPopup, useExitIntent } from "@/components/funnel/ExitPopup";
import { rich } from "@/components/ui/Accent";
import { track } from "@/lib/analytics";
import { fmt, useI18n } from "@/i18n";

const TOTAL_Q = QUESTIONS.length;

/** The skin analysis: 16 questions, 3 short insight cards, then her name and email. */
export default function Analysis() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { state, update } = useFunnel();
  const [step, setStep] = useState(0);
  const exit = useExitIntent(true);

  // Start the real 20-minute bonus timer the first time she opens the analysis
  useEffect(() => {
    if (!state.analysisStartAt) update({ analysisStartAt: Date.now() });
    track("quiz_start");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isEmail = step === STEPS.length;
  const current = STEPS[step];
  const qIndex = STEPS.slice(0, Math.min(step + 1, STEPS.length)).filter((s) => s.kind === "question").length;
  const left = Math.max(1, TOTAL_Q - qIndex + (current?.kind === "question" ? 1 : 0));

  const next = () => setStep((s) => Math.min(STEPS.length, s + 1));
  const back = () => (step === 0 ? exit.requestOpen() : setStep(step - 1));

  const choose = (qId: string, optId: string, multi?: boolean) => {
    const selected = state.answers[qId] ?? [];
    const nextSel = multi ? (selected.includes(optId) ? selected.filter((s) => s !== optId) : [...selected, optId]) : [optId];
    update({ answers: { ...state.answers, [qId]: nextSel } });
    if (!multi) setTimeout(next, 260);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    track("quiz_complete");
    track("lead", { email: state.email });
    navigate("/result");
  };

  const input =
    "w-full rounded-3xl border border-white/70 bg-white/85 px-6 py-5 text-lg outline-none transition focus:border-rose focus:bg-white focus:shadow-soft";

  return (
    <FunnelLayout
      timer
      onLogoClick={exit.requestOpen}
      top={
        <div className="flex items-center gap-4">
          <button onClick={back} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/70 text-muted transition hover:text-ink" aria-label={t.funnel.back}>
            ‹
          </button>
          <ProgressBar value={(Math.min(step, STEPS.length) / STEPS.length) * 100} />
          <span className="shrink-0 text-xs tabular-nums text-muted">{isEmail ? "✓" : `${qIndex}/${TOTAL_Q}`}</span>
        </div>
      }
    >
      {!isEmail && current?.kind === "question" && (
        <QuestionView
          key={current.q.id}
          id={current.q.id}
          multi={current.q.multi}
          options={current.q.options.map((o) => o.id)}
          selected={state.answers[current.q.id] ?? []}
          onChoose={(o) => choose(current.q.id, o, current.q.multi)}
          onContinue={next}
          counter={fmt(t.analysis.progress, { n: qIndex, total: TOTAL_Q })}
        />
      )}

      {!isEmail && current?.kind === "insight" && (
        <div key={`insight-${current.index}`} className="stagger pt-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-lavender p-7 sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white">
              <GotaGlow className="h-7 w-6" />
            </span>
            <h2 className="mt-5 text-[2rem] leading-[1.1] sm:text-4xl">{rich(t.analysis.insights[current.index].title)}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/80">{t.analysis.insights[current.index].text}</p>
          </div>
          <Button className="mt-8 w-full sm:w-auto" onClick={next}>
            {t.analysis.continue} <Arrow />
          </Button>
        </div>
      )}

      {isEmail && (
        <form onSubmit={submit} className="stagger pt-8">
          <p className="eyebrow">{t.analysis.emailEyebrow}</p>
          <h1 className="mt-3 text-[2rem] leading-tight sm:text-5xl">{t.analysis.emailTitle}</h1>
          <p className="mt-3 text-muted">{t.analysis.emailText}</p>
          <div className="mt-8 space-y-3">
            <input id="analysis-name" required autoComplete="given-name" placeholder={t.analysis.name} value={state.name} onChange={(e) => update({ name: e.target.value })} className={input} />
            <input id="analysis-email" required type="email" inputMode="email" autoComplete="email" placeholder={t.analysis.email} value={state.email} onChange={(e) => update({ email: e.target.value })} className={input} />
          </div>
          <div>
            <Button type="submit" variant="glow" className="mt-6 w-full sm:w-auto">
              {t.analysis.submit} <Arrow />
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
            <Icon name="lock" className="h-3.5 w-3.5" /> {t.analysis.privacy}
          </p>
        </form>
      )}

      <ExitPopup
        open={exit.open}
        left={left}
        onStay={() => exit.setOpen(false)}
        onLeave={() => {
          exit.setOpen(false);
          navigate("/");
        }}
      />
    </FunnelLayout>
  );
}

function QuestionView({
  id,
  multi,
  options,
  selected,
  onChoose,
  onContinue,
  counter,
}: {
  id: string;
  multi?: boolean;
  options: string[];
  selected: string[];
  onChoose: (o: string) => void;
  onContinue: () => void;
  counter: string;
}) {
  const { t } = useI18n();
  const copy = (t.analysis.questions as Record<string, { title: string; subtitle: string; options: Record<string, string> }>)[id];
  const twoCols = options.length === 4 && !multi && options.every((o) => (copy.options[o] ?? "").length < 22);
  return (
    <div className="pt-6 sm:pt-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{counter}</p>
      <h1 className="mt-3 animate-fade-up text-[1.9rem] leading-tight [text-wrap:balance] sm:text-5xl">{copy.title}</h1>
      {copy.subtitle && <p className="mt-3 animate-fade-up text-muted [animation-delay:.05s]">{copy.subtitle}</p>}
      <div className={`stagger mt-8 grid gap-3 ${twoCols ? "grid-cols-2" : ""}`}>
        {options.map((o) => {
          const active = selected.includes(o);
          return (
            <button
              key={o}
              onClick={() => onChoose(o)}
              className={`flex min-h-[60px] items-center gap-4 rounded-3xl border px-5 py-4 text-left text-[17px] transition-all duration-300 ${
                active ? "border-ink bg-ink text-cream shadow-soft" : "border-white/70 bg-white/75 hover:border-rose/60 hover:bg-white"
              }`}
            >
              <span className="flex-1">{copy.options[o]}</span>
              {multi && (
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs ${active ? "border-cream bg-cream text-ink" : "border-muted/40"}`}>
                  {active ? "✓" : ""}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {multi && (
        <Button
          className="sticky bottom-[calc(16px+env(safe-area-inset-bottom,0px))] mt-8 w-full shadow-soft sm:static sm:w-auto sm:shadow-none"
          disabled={selected.length === 0}
          onClick={onContinue}
        >
          {t.analysis.continue} <Arrow />
        </Button>
      )}
    </div>
  );
}
