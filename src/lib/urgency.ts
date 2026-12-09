import { useEffect, useState } from "react";
import { ANALYSIS_TIMER, FOUNDING_ENDS } from "@/data/urgency";
import { ORDER_BUMP_PRICE } from "@/data/plans";
import { useFunnel } from "@/context/FunnelContext";

/** Re-renders every `ms` milliseconds and returns the current time. */
export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

/** Milliseconds until the founding price ends (0 when over). */
export function useFoundingLeft() {
  const now = useNow(1000);
  return Math.max(0, new Date(FOUNDING_ENDS).getTime() - now);
}

/**
 * Real 20-minute timer that starts when she opens the skin analysis.
 * While it runs: the 3 bonuses are included and the PDF bump costs ANALYSIS_TIMER.bumpPrice.
 */
export function useAnalysisTimer() {
  const { state } = useFunnel();
  const now = useNow(1000);
  if (!state.analysisStartAt) return { started: false, active: false, left: ANALYSIS_TIMER.minutes * 60_000, bumpPrice: ORDER_BUMP_PRICE };
  const left = Math.max(0, state.analysisStartAt + ANALYSIS_TIMER.minutes * 60_000 - now);
  return { started: true, active: left > 0, left, bumpPrice: left > 0 ? ANALYSIS_TIMER.bumpPrice : ORDER_BUMP_PRICE };
}

export function splitTime(ms: number) {
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export const pad = (n: number) => String(n).padStart(2, "0");
