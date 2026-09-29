export type PlanId = "monthly" | "yearly";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  period: string;
  perDay: string;
  highlight?: string;
  note: string;
};

export const CURRENCY = "€";

/** Low-ticket entry: 7-day reset, then continues to the chosen membership. */
export const TRIAL = { name: "7-Day Soft Reset", price: 7 };

export const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    price: 19,
    period: "/month",
    perDay: "€0.63 a day",
    note: "Cancel anytime",
  },
  {
    id: "yearly",
    name: "Yearly",
    price: 149,
    period: "/year",
    perDay: "€0.41 a day",
    highlight: "Save 35%",
    note: "Best value · 2 bonus programs",
  },
];

export const ORDER_BUMP = {
  name: "Face Ritual Guide",
  price: 9,
  description: "Printable 30-day face yoga & lymphatic massage guide. Lifetime access.",
};

export const UPSELL = {
  name: "Switch to Yearly",
  saving: "Save €79 vs. monthly",
};

export const MEMBERSHIP_FEATURES = [
  "Personal Soft Plan, updated every week",
  "15-min daily rituals across 6 pillars",
  "Soft Score tracking for sleep, energy & mood",
  "New programs every month",
  "Private members' circle",
];

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;
