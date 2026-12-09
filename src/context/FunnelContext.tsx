import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { PlanId, UpsellId } from "@/data/plans";

export type Answers = Record<string, string[]>;

export type FunnelState = {
  answers: Answers;
  name: string;
  email: string;
  plan: PlanId;
  orderBump: boolean;
  upsellAccepted: boolean | null;
  /** When she opened the skin analysis (ms) — starts the real 20-minute bonus timer */
  analysisStartAt: number | null;
  /** In-app upsells bought (demo) */
  owned: UpsellId[];
  /** App: routines completed (routine ids), favourites and daily check-ins (demo, stored on the device) */
  done: string[];
  favorites: string[];
  checkins: { date: string; mood: number; sleep: number; puffy: number }[];
};

const INITIAL: FunnelState = {
  answers: {},
  name: "",
  email: "",
  plan: "monthly",
  orderBump: false,
  upsellAccepted: null,
  analysisStartAt: null,
  owned: [],
  done: [],
  favorites: [],
  checkins: [],
};

const STORAGE_KEY = "softclub:funnel";

type Ctx = {
  state: FunnelState;
  update: (patch: Partial<FunnelState>) => void;
  reset: () => void;
};

const FunnelContext = createContext<Ctx | null>(null);

function load(): FunnelState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? { ...INITIAL, ...JSON.parse(raw) } : INITIAL;
  } catch {
    return INITIAL;
  }
}

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FunnelState>(load);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable — state stays in memory */
    }
  }, [state]);

  const update = (patch: Partial<FunnelState>) => setState((s) => ({ ...s, ...patch }));
  const reset = () => setState(INITIAL);

  return <FunnelContext.Provider value={{ state, update, reset }}>{children}</FunnelContext.Provider>;
}

export function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error("useFunnel must be used inside FunnelProvider");
  return ctx;
}
