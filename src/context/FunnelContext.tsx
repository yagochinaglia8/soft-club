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
  /** App: first-visit tutorial seen */
  onboarded: boolean;
  /** App: days completed per program (ISO dates) */
  programDays: Record<string, string[]>;
  /** App: in-app notifications */
  notifications: { id: string; kind: string; title: string; text: string; at: number; read: boolean }[];
  /** App: settings */
  settings: { reminderHour: number; notify: boolean; dailyMinutes: number; sound: boolean };
  /** App: medals already announced (ids) */
  medalsSeen: string[];
  /** App: number of progress photos saved */
  photos: number;
  /** Funnel: free 4 minute demo (downsell) */
  downsell: { shownAt: number | null; demoStartAt: number | null; offerStartAt: number | null };
  memberSince: number | null;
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
  onboarded: false,
  programDays: {},
  notifications: [],
  settings: { reminderHour: 19, notify: false, dailyMinutes: 15, sound: true },
  medalsSeen: [],
  photos: 0,
  downsell: { shownAt: null, demoStartAt: null, offerStartAt: null },
  memberSince: null,
};

const STORAGE_KEY = "softclub:funnel";

type Ctx = {
  state: FunnelState;
  update: (patch: Partial<FunnelState> | ((s: FunnelState) => Partial<FunnelState>)) => void;
  reset: () => void;
};

const FunnelContext = createContext<Ctx | null>(null);

function load(): FunnelState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
    return raw ? { ...INITIAL, ...JSON.parse(raw) } : INITIAL;
  } catch {
    return INITIAL;
  }
}

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FunnelState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable — state stays in memory */
    }
  }, [state]);

  const update = (patch: Partial<FunnelState> | ((s: FunnelState) => Partial<FunnelState>)) =>
    setState((s) => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) }));
  const reset = () => setState(INITIAL);

  return <FunnelContext.Provider value={{ state, update, reset }}>{children}</FunnelContext.Provider>;
}

export function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error("useFunnel must be used inside FunnelProvider");
  return ctx;
}
