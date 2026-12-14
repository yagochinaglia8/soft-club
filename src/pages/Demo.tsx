import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import AppHome from "@/pages/AppHome";
import { Button } from "@/components/ui/Button";
import { GotaGlow } from "@/components/ui/Logo";
import { useFunnel } from "@/context/FunnelContext";
import { TRIAL_PRICE } from "@/data/plans";
import { pad, splitTime, useNow } from "@/lib/urgency";
import { fmt, useI18n } from "@/i18n";

const DEMO_MS = 4 * 60_000;
const OFFER_MS = 5 * 60_000;

/**
 * Free 4 minute preview of the member area (most things locked), opened once from the offer page.
 * When it ends, the same offer appears with a real 5 minute window. After that it is gone on this device.
 */
export default function Demo() {
  const { t, money } = useI18n();
  const D = t.downsell;
  const { state, update } = useFunnel();
  const now = useNow(1000);
  const { demoStartAt, offerStartAt } = state.downsell;
  const demoLeft = demoStartAt ? Math.max(0, demoStartAt + DEMO_MS - now) : 0;
  const demoOver = !!demoStartAt && demoLeft === 0;
  const offerLeft = offerStartAt ? Math.max(0, offerStartAt + OFFER_MS - now) : OFFER_MS;
  const expired = !!offerStartAt && offerLeft === 0;

  useEffect(() => {
    if (demoOver && !offerStartAt) update((s) => ({ downsell: { ...s.downsell, offerStartAt: Date.now() } }));
  }, [demoOver, offerStartAt, update]);

  if (!demoStartAt) return <Navigate to="/offer" replace />;
  const dt = splitTime(demoLeft);
  const ot = splitTime(offerLeft);

  const bar = (
    <div className="fixed inset-x-0 top-0 z-50 bg-[linear-gradient(90deg,#9D88D8_0%,#B7A6E3_35%,#E4A3B4_100%)] pt-[env(safe-area-inset-top,0px)] text-ink">
      <div className="mx-auto flex h-11 max-w-3xl items-center justify-between gap-3 px-4 text-[13px] font-semibold sm:text-sm">
        <span className="flex items-center gap-2">
          {D.bar}
          <span className="rounded-lg bg-white/70 px-2.5 py-1 font-display text-base font-normal tabular-nums leading-none">{pad(dt.m)}:{pad(dt.s)}</span>
        </span>
        <Button to="/checkout" className="!px-4 !py-1.5 text-xs">{D.previewCta}</Button>
      </div>
    </div>
  );

  return (
    <>
      <AppHome demo topBar={bar} />
      {demoOver && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/55 p-3 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true" aria-label={D.endTitle}>
          <div className="w-full max-w-md animate-[fadeUp_.4s_cubic-bezier(.2,.7,.2,1)_both] rounded-[2rem] bg-cream p-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))] text-center shadow-soft sm:pb-6">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blush"><GotaGlow className="h-8 w-7" /></span>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{D.endTitle}</p>
            {expired ? (
              <>
                <p className="mx-auto mt-3 max-w-[30ch] text-[15px] leading-relaxed">{D.offerExpired}</p>
                <Button to="/" variant="ghost" className="mt-6 w-full">{D.offerExpiredCta}</Button>
              </>
            ) : (
              <>
                <h2 className="mt-1 text-[1.8rem] leading-[1.1]">{fmt(D.offerTitle, { price: money(TRIAL_PRICE) })}</h2>
                <p className="mx-auto mt-3 max-w-[32ch] text-[15px] leading-relaxed text-muted">{D.offerText}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted">{D.offerTimer}</p>
                <p className="font-display text-5xl tabular-nums">{pad(ot.m)}:{pad(ot.s)}</p>
                <Button to="/checkout" variant="glow" className="mt-5 w-full">{fmt(D.offerCta, { price: money(TRIAL_PRICE) })}</Button>
                <p className="mt-3 text-xs font-semibold text-[#B25D74]">⏳ {D.once}</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
