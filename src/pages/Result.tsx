import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Science, GlowRadar } from "@/components/funnel/Science";
import { BenefitsPopup } from "@/components/funnel/BenefitsPopup";
import { useExitIntent } from "@/components/funnel/ExitPopup";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { GotaGlow } from "@/components/ui/Logo";
import { Accent, rich } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Blob } from "@/components/ui/Blob";
import { computeResult } from "@/lib/analysis";
import { PLANS } from "@/data/plans";
import { track } from "@/lib/analytics";
import { CountUp, Reveal } from "@/lib/motion";
import { fmt, useI18n } from "@/i18n";

/** Short "reading your answers" moment, then the full result. */
export default function Result() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 3600);
    return () => clearTimeout(id);
  }, []);
  return <FunnelLayout timer>{ready ? <ResultView /> : <Analyzing />}</FunnelLayout>;
}

function Analyzing() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const steps = t.analyzing.steps;
  useEffect(() => {
    const id = setInterval(() => setI((n) => Math.min(steps.length - 1, n + 1)), 900);
    return () => clearInterval(id);
  }, [steps.length]);
  return (
    <div className="grid min-h-[60svh] place-items-center text-center">
      <div>
        <div className="relative mx-auto h-36 w-36">
          <Blob tone="rose" shape="lotus" blur={6} className="absolute inset-0 animate-breathe" />
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
            <circle cx="50" cy="50" r="46" fill="none" stroke="white" strokeOpacity=".6" strokeWidth="3" />
            <circle cx="50" cy="50" r="46" fill="none" stroke="#1F1A24" strokeWidth="3" strokeLinecap="round" strokeDasharray="289" className="animate-[dash_3.6s_ease-out_both]" />
          </svg>
        </div>
        <h1 className="mt-8 text-3xl">{t.analyzing.title}</h1>
        <ul className="mx-auto mt-6 max-w-xs space-y-2.5 text-left text-[15px]">
          {steps.map((s, n) => (
            <li key={s} className={`flex items-center gap-3 transition-opacity duration-500 ${n <= i ? "opacity-100" : "opacity-30"}`}>
              <span className={`grid h-5 w-5 place-items-center rounded-full text-[11px] ${n < i ? "bg-mint" : "bg-white"}`}>{n < i ? "✓" : ""}</span>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const DIM_COLORS: Record<string, string> = {
  rest: "from-lilac to-lavender",
  hydration: "from-[#9ED3E6] to-mint",
  calm: "from-sage to-mint",
  posture: "from-peach to-butter",
  circulation: "from-rose to-blush",
  routine: "from-lilac to-rose",
};

function ResultView() {
  const { t, money } = useI18n();
  const { state } = useFunnel();
  const r = useMemo(() => computeResult(state.answers), [state.answers]);
  const name = state.name || t.result.fallbackName;
  const navigate = useNavigate();
  useExitIntent(true); // back button stays inside the funnel
  const monthly = PLANS[0];
  const opt = (id: string, value: string | undefined, fallback: string) =>
    (t.analysis.questions as Record<string, { options: Record<string, string> }>)[id].options[value ?? fallback] ?? "";

  useEffect(() => {
    track("view_offer", { step: "result" });
  }, []);

  // projection points week 0..4 (gentle curve, honest estimate)
  const pts = [0, 1, 2, 3, 4].map((w) => r.score + (r.potential - r.score) * (1 - Math.pow(1 - w / 4, 1.6)));
  const toY = (v: number) => 110 - ((v - 20) / 80) * 100;
  const path = pts.map((v, i) => `${i ? "L" : "M"} ${10 + i * 70} ${toY(v).toFixed(1)}`).join(" ");

  const profile = [
    { k: t.result.profile.skin, v: opt("skinType", r.raw.skinType, "normal") },
    { k: t.result.profile.zone, v: opt("zone", r.raw.zone, "eyes") },
    { k: t.result.profile.sleep, v: opt("sleepHours", r.raw.sleepHours, "5to6") },
    { k: t.result.profile.time, v: fmt(t.result.profile.minutes, { n: r.minutes }) },
  ];

  return (
    <div>
      {/* 1. Hello + where she is */}
      <div className="stagger">
        <p className="eyebrow">{t.result.eyebrow}</p>
        <h1 className="mt-3 text-[2.3rem] leading-[1.05] [text-wrap:balance] sm:text-5xl">
          {fmt(t.result.title1, { name })} <Accent>{t.result.title2}</Accent>
        </h1>
        <p className="mt-3 max-w-[34ch] text-muted">{t.result.lead}</p>
      </div>

      {/* 2. Score now → potential */}
      <Reveal className="mt-8 overflow-hidden rounded-[2rem] bg-ink p-6 text-cream sm:p-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cream/60">{t.result.now}</p>
            <p className="mt-2 font-display text-6xl font-light leading-none sm:text-7xl">
              <CountUp to={r.score} />
            </p>
          </div>
          <span className="mb-3 text-2xl text-rose">→</span>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.18em] text-cream/60">{t.result.potential}</p>
            <p className="mt-2 bg-glow bg-clip-text font-display text-6xl font-light leading-none text-transparent sm:text-7xl">
              <CountUp to={r.potential} duration={1800} />
            </p>
          </div>
        </div>
        <div className="relative mt-6 h-2.5 rounded-full bg-white/15">
          <span className="absolute inset-y-0 left-0 rounded-full bg-glow opacity-40" style={{ width: `${r.potential}%` }} />
          <span className="absolute inset-y-0 left-0 origin-left animate-[grow_1.4s_ease-out_both] rounded-full bg-cream" style={{ width: `${r.score}%` }} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-cream/75">{fmt(t.result.scoreText, { gain: r.potential - r.score })}</p>
      </Reveal>

      {/* Extra CTA right after the score */}
      <Button to="/offer" className="mt-5 w-full sm:w-auto">
        {t.resultX.ctaMid} <Arrow />
      </Button>

      {/* Radar */}
      <Reveal className="mt-6 rounded-[2rem] bg-white/80 p-6 sm:p-8">
        <h2 className="text-2xl">{t.resultX.radarTitle}</h2>
        <p className="mt-1 text-sm text-muted">{t.resultX.radarText}</p>
        <div className="mt-4">
          <GlowRadar dims={r.dims} labels={t.result.dims} />
        </div>
        <div className="mt-2 flex justify-center gap-5 text-xs text-muted">
          <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#B7A6E3]" />{t.result.now}</span>
          <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full border-2 border-dashed border-rose" />{t.result.potential}</span>
        </div>
      </Reveal>

      {/* 3. Six dimensions */}
      <Reveal className="mt-6 rounded-[2rem] bg-white/80 p-6 sm:p-8">
        <h2 className="text-2xl">{t.result.dimsTitle}</h2>
        <p className="mt-1 text-sm text-muted">{t.result.dimsText}</p>
        <ul className="mt-6 space-y-5">
          {r.dims.map((d, i) => (
            <li key={d.id}>
              <div className="flex items-baseline justify-between text-[15px]">
                <span>
                  {t.result.dims[d.id]}
                  {d.id === r.weakest && <span className="ml-2 rounded-full bg-blush px-2 py-0.5 text-[11px]">{t.result.focusTag}</span>}
                </span>
                <span className="tabular-nums text-muted">
                  {d.now} <span className="text-ink">→ {d.potential}</span>
                </span>
              </div>
              <div className="relative mt-2 h-2 rounded-full bg-line">
                <span className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r opacity-35 ${DIM_COLORS[d.id]}`} style={{ width: `${d.potential}%` }} />
                <span
                  className={`absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r ${DIM_COLORS[d.id]}`}
                  style={{ width: `${d.now}%`, animation: `grow 1.2s ${0.15 * i}s ease-out both` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* 4. Projection */}
      <Reveal className="mt-6 rounded-[2rem] bg-white/80 p-6 sm:p-8">
        <h2 className="text-2xl">{t.result.chartTitle}</h2>
        <svg viewBox="0 0 300 130" className="mt-5 w-full" role="img" aria-label={t.result.chartTitle}>
          <defs>
            <linearGradient id="proj" x1="0" x2="1">
              <stop offset="0" stopColor="#B7A6E3" />
              <stop offset="1" stopColor="#E4A3B4" />
            </linearGradient>
            <linearGradient id="projFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#E4A3B4" stopOpacity=".28" />
              <stop offset="1" stopColor="#E4A3B4" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 50, 70, 90].map((v) => (
            <line key={v} x1="10" x2="290" y1={toY(v)} y2={toY(v)} stroke="#EDE6EE" strokeWidth="1" />
          ))}
          <path d={`${path} L 290 120 L 10 120 Z`} fill="url(#projFill)" />
          <path d={path} fill="none" stroke="url(#proj)" strokeWidth="3" strokeLinecap="round" className="draw" />
          {pts.map((v, i) => (
            <circle key={i} cx={10 + i * 70} cy={toY(v)} r={i === 4 ? 5 : 3.5} fill={i === 4 ? "#E4A3B4" : "#fff"} stroke="#B7A6E3" strokeWidth="2" />
          ))}
        </svg>
        <div className="mt-1 flex justify-between text-[11px] text-muted">
          {t.result.weeks.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">{t.result.disclaimer}</p>
      </Reveal>

      {/* 5. What her answers say */}
      <Reveal className="mt-10">
        <h2 className="text-2xl">{t.result.insightsTitle}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {r.insights.map((id, i) => (
            <div key={id} className={`rounded-3xl p-5 ${["bg-blush/70", "bg-lavender/80", "bg-peach/70", "bg-sage/60"][i % 4]}`}>
              <p className="text-[17px] leading-snug">{rich(t.result.insights[id].title)}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{fmt(t.result.insights[id].text, { spend: money(r.spend) })}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* 6. Profile */}
      <Reveal className="mt-6 grid grid-cols-2 gap-3">
        {profile.map((p) => (
          <div key={p.k} className="rounded-3xl bg-white/80 p-4">
            <p className="text-xs text-muted">{p.k}</p>
            <p className="mt-1 text-[15px] leading-snug">{p.v}</p>
          </div>
        ))}
      </Reveal>

      {/* 7. Her plan (70/30) */}
      <Reveal className="mt-10 rounded-[2rem] bg-white/80 p-6 sm:p-8">
        <h2 className="text-2xl">{t.result.planTitle}</h2>
        <p className="mt-1 text-sm text-muted">{fmt(t.result.planText, { n: r.minutes })}</p>
        <ul className="mt-5 space-y-3">
          {r.focus.map((p, i) => (
            <li key={p.id} className="flex items-center gap-4 rounded-2xl bg-shell/80 p-3.5">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-display text-lg ${p.skin || i < 2 ? "bg-blush" : "bg-sage"}`}>{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px]">{t.pillars.items[p.id].name}</span>
                <span className="block text-xs text-muted">{t.pillars.items[p.id].short}</span>
              </span>
              <span className="text-xs text-muted">{p.minutes} min</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-line">
          <span className="h-full w-[70%] bg-gradient-to-r from-blush to-rose" />
          <span className="h-full w-[30%] bg-gradient-to-r from-sage to-mint" />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>70% · {t.result.splitFace}</span>
          <span>30% · {t.result.splitBody}</span>
        </div>
      </Reveal>

      {/* 8. Spend comparison */}
      <Reveal className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-white/60 p-5">
          <p className="text-xs text-muted">{t.result.spendYou}</p>
          <p className="mt-1 font-display text-3xl">{money(r.spend)}</p>
          <p className="text-xs text-muted">{t.result.perMonth}</p>
        </div>
        <div className="rounded-3xl bg-ink p-5 text-cream">
          <p className="text-xs text-cream/60">{t.result.spendUs}</p>
          <p className="mt-1 font-display text-3xl">{money(monthly.perDay ?? 0.63)}</p>
          <p className="text-xs text-cream/60">{t.result.perDay}</p>
        </div>
      </Reveal>

      <Science poorSleep={["lt5", "5to6"].includes(r.raw.sleepHours ?? "")} />

      {/* 9. Note from Soft */}
      <Reveal className="mt-10 rounded-[2rem] bg-lavender/80 p-6 sm:p-8">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white">
          <GotaGlow className="h-6 w-5" />
        </span>
        <p className="mt-4 font-display text-xl leading-relaxed">{fmt(t.result.note, { name })}</p>
        <p className="mt-3 text-sm text-ink/70">{t.result.noteSign}</p>
      </Reveal>

      <div className="sticky bottom-[calc(12px+env(safe-area-inset-bottom,0px))] z-20 mt-10 sm:static">
        <Button to="/offer" variant="glow" className="w-full shadow-soft sm:w-auto">
          {t.result.cta} <Arrow />
        </Button>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <Icon name="heart" className="h-3.5 w-3.5" /> {t.result.ctaNote}
      </p>
      <BenefitsPopup onGo={() => navigate("/offer")} />
    </div>
  );
}
