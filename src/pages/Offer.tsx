import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFunnel } from "@/context/FunnelContext";
import { FunnelLayout } from "@/components/layout/FunnelLayout";
import { Button, Arrow } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Media";
import { PdfCover } from "@/components/ui/PdfCover";
import { Accent } from "@/components/ui/Accent";
import { Icon } from "@/components/ui/Icon";
import { GotaGlow } from "@/components/ui/Logo";
import { FoundingCountdown } from "@/components/ui/Countdown";
import { Testimonials } from "@/sections/landing/Testimonials";
import { GlowRadar } from "@/components/funnel/Science";
import { BONUSES, PLANS, REFUND_DAYS, TRIAL_PRICE } from "@/data/plans";
import { computeResult } from "@/lib/analysis";
import { useAnalysisTimer } from "@/lib/urgency";
import { track } from "@/lib/analytics";
import { CountUp, Reveal } from "@/lib/motion";
import { fmt, useI18n } from "@/i18n";

const STACK_PHOTOS = ["routines/face-wake-1.jpg", "routines/pilates-core-3.jpg", "routines/eyes-1.jpg", "routines/depuff-2.jpg", "routines/sleep-wind-1.jpg"];

/**
 * The offer: her result and what to improve first, the price (first month €7, then €19),
 * what she gets, timed bonuses, testimonials and the refund promise.
 * The back button does not leave this page: the first time it opens the free 4 minute preview offer.
 */
export default function Offer() {
  const { t, money } = useI18n();
  const navigate = useNavigate();
  const { state, update } = useFunnel();
  const timer = useAnalysisTimer();
  const r = useMemo(() => computeResult(state.answers), [state.answers]);
  const O = t.offerX;
  const [downsell, setDownsell] = useState(false);
  const monthly = PLANS[0];
  const lifetime = PLANS[1];
  const weakest = [...r.dims].sort((a, b) => a.now - b.now).slice(0, 3);

  useEffect(() => {
    track("view_offer", { step: "offer" });
    window.history.pushState({ softOffer: true }, "");
    const onPop = () => {
      window.history.pushState({ softOffer: true }, "");
      setDownsell(true);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const used = !!state.downsell.shownAt;
  const startDemo = () => {
    update((s) => ({ downsell: { ...s.downsell, shownAt: s.downsell.shownAt ?? Date.now(), demoStartAt: Date.now(), offerStartAt: null } }));
    track("downsell_demo");
    navigate("/demo");
  };

  const stackTotal = t.offer.stack.reduce((a, s) => a + s.value, 0) + (timer.active ? t.bonuses.items.reduce((a, b) => a + b.value, 0) : 0);

  const PriceCard = ({ id }: { id: string }) => (
    <div id={id} className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-cream shadow-soft sm:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-glow opacity-30 blur-2xl" />
      <p className="text-xs uppercase tracking-[0.2em] text-cream/60">{O.priceEyebrow}</p>
      <div className="mt-3 flex items-end gap-3">
        <p className="font-display text-6xl font-light leading-none">{money(TRIAL_PRICE)}</p>
        <p className="pb-1.5 text-sm text-cream/80">{O.priceFirst}</p>
      </div>
      <p className="mt-2 text-sm text-cream/75">{fmt(O.priceThen, { price: money(monthly.price) })}</p>
      <p className="mt-1 text-xs text-cream/55">{fmt(O.priceLifetime, { price: money(lifetime.price) })}</p>
      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/10 p-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint text-ink"><Icon name="heart" className="h-4 w-4" /></span>
        <p className="text-sm leading-snug">{t.pricing.guarantee}</p>
      </div>
      <Button to="/checkout" variant="glow" className="mt-5 w-full" onClick={() => track("initiate_checkout", { plan: state.plan })}>
        {fmt(t.offer.cta, { price: money(TRIAL_PRICE) })} <Arrow />
      </Button>
    </div>
  );

  return (
    <FunnelLayout timer>
      {/* 1. Headline */}
      <div className="stagger">
        <p className="eyebrow">{t.offer.eyebrow}</p>
        <h1 className="mt-3 text-[2.3rem] leading-[1.05] [text-wrap:balance] sm:text-5xl">
          {t.offer.title1} <Accent>{t.offer.title2}</Accent>
        </h1>
        <p className="mt-3 max-w-[38ch] text-muted">{fmt(t.offer.text, { days: REFUND_DAYS })}</p>
      </div>

      {/* 2. Her result and what to improve */}
      <Reveal className="mt-7 overflow-hidden rounded-[2rem] bg-white/85 p-6 shadow-soft sm:p-8">
        <p className="eyebrow">{O.resultEyebrow}</p>
        <h2 className="mt-2 text-2xl leading-tight">{O.resultTitle}</h2>
        {state.name && <p className="text-sm text-muted">{state.name}</p>}
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center">
          <div className="rounded-3xl bg-shell p-4">
            <p className="text-xs text-muted">{O.now}</p>
            <p className="font-display text-5xl font-light"><CountUp to={r.score} /></p>
          </div>
          <span className="text-2xl text-rose">→</span>
          <div className="rounded-3xl bg-[linear-gradient(135deg,#EEE8FB,#FBE3EA)] p-4">
            <p className="text-xs text-muted">{O.potential}</p>
            <p className="font-display text-5xl font-light"><CountUp to={r.potential} duration={1800} /></p>
          </div>
        </div>
        <div className="mt-4 sm:flex sm:items-center sm:gap-6">
          <div className="sm:w-1/2"><GlowRadar dims={r.dims} labels={t.result.dims} /></div>
          <div className="mt-2 sm:mt-0 sm:w-1/2">
            <p className="font-semibold">{O.improveTitle}</p>
            <p className="text-sm text-muted">{O.improveText}</p>
            <ul className="mt-3 space-y-3">
              {weakest.map((d) => (
                <li key={d.id}>
                  <div className="flex justify-between text-sm">
                    <span>{t.result.dims[d.id]}</span>
                    <span className="tabular-nums text-muted">{d.now} → <b className="text-ink">{d.potential}</b></span>
                  </div>
                  <div className="relative mt-1.5 h-2 rounded-full bg-line">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-rose/30" style={{ width: `${d.potential}%` }} />
                    <span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-lilac to-rose" style={{ width: `${d.now}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* 3. Price */}
      <Reveal className="mt-6"><PriceCard id="price-top" /></Reveal>

      {/* 4. What she gets */}
      <h2 className="mt-12 text-2xl">{O.deliverablesTitle}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {t.offer.stack.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} className={`overflow-hidden rounded-3xl bg-white shadow-sm ${i === 1 ? "sm:row-span-2" : ""}`}>
            <Photo file={STACK_PHOTOS[i]} ratio="16:9" tone="rose" bare className={`w-full ${i === 1 ? "aspect-[4/3] sm:aspect-[4/5]" : "aspect-[16/9]"}`} />
            <div className="flex items-start gap-3 p-4">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage"><Icon name="check" className="h-3.5 w-3.5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-snug">{s.title}</span>
                <span className="block text-xs leading-relaxed text-muted">{s.text}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* 5. Bonuses tied to the timer */}
      <Reveal className={`mt-4 rounded-3xl p-5 transition-opacity ${timer.active ? "bg-[linear-gradient(120deg,#EEE8FB,#FBE3EA)]" : "bg-shell opacity-60"}`}>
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
        <div className="mt-4 flex items-end justify-between border-t border-white/70 pt-4">
          <div>
            <p className="text-xs text-muted">{t.offer.totalValue}</p>
            <s className="text-lg text-muted">{money(stackTotal)}</s>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted">{O.priceFirst}</p>
            <p className="font-display text-4xl font-light leading-none">{money(TRIAL_PRICE)}</p>
          </div>
        </div>
      </Reveal>

      {/* 6. Testimonials (same as the home page) */}
      <div className="-mx-4 sm:-mx-6">
        <Testimonials />
      </div>

      {/* 7. From the second month */}
      <h2 className="text-2xl">{O.chooseAfter}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {PLANS.map((p) => {
          const active = state.plan === p.id;
          const copy = t.pricing.plans[p.id];
          return (
            <button
              key={p.id}
              onClick={() => update({ plan: p.id })}
              className={`relative rounded-[1.75rem] border-2 p-5 text-left transition-all duration-300 ${active ? "border-ink bg-white shadow-soft" : "border-transparent bg-white/60 hover:bg-white"}`}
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
              <p className="mt-1 text-sm text-muted">{copy.note}</p>
            </button>
          );
        })}
      </div>
      <FoundingCountdown className="mt-5" />

      {/* 8. Price again */}
      <Reveal className="mt-8"><PriceCard id="price-bottom" /></Reveal>

      {downsell && <DownsellModal used={used} onStart={startDemo} onClose={() => setDownsell(false)} />}
    </FunnelLayout>
  );
}

function DownsellModal({ used, onStart, onClose }: { used: boolean; onStart: () => void; onClose: () => void }) {
  const { t, money } = useI18n();
  const D = t.downsell;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={D.title}>
      <button className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} aria-label={D.decline} />
      <div className="relative w-full max-w-md animate-[fadeUp_.4s_cubic-bezier(.2,.7,.2,1)_both] overflow-hidden rounded-[2rem] bg-cream shadow-soft">
        <div className="relative h-40">
          <Photo file="routines/face-wake-3.jpg" ratio="16:9" tone="rose" bare className="absolute inset-0" />
          <span className="absolute inset-0 bg-gradient-to-t from-cream via-cream/20 to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-ink px-3 py-1.5 font-display text-lg text-cream">04:00</span>
        </div>
        <div className="p-6 pt-2 pb-[calc(24px+env(safe-area-inset-bottom,0px))] text-center sm:pb-6">
          <span className="mx-auto -mt-10 grid h-14 w-14 place-items-center rounded-full bg-white shadow-soft"><GotaGlow className="h-8 w-7" /></span>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{D.eyebrow}</p>
          <h2 className="mt-1 text-[1.8rem] leading-[1.1]">{used ? t.downsell.offerTitle.replace("{price}", money(TRIAL_PRICE)) : D.title}</h2>
          <p className="mx-auto mt-3 max-w-[32ch] text-[15px] leading-relaxed text-muted">{used ? t.downsell.offerText : D.text}</p>
          {used ? (
            <Button to="/checkout" variant="glow" className="mt-6 w-full">{fmt(D.offerCta, { price: money(TRIAL_PRICE) })}</Button>
          ) : (
            <>
              <Button variant="glow" className="mt-6 w-full" onClick={onStart}>{D.cta}</Button>
              <p className="mt-3 text-xs font-semibold text-[#B25D74]">⏳ {D.once}</p>
            </>
          )}
          <button onClick={onClose} className="mt-2 w-full py-2 text-sm text-muted">{D.decline}</button>
        </div>
      </div>
    </div>
  );
}
