/** Prices in EUR. Names and copy live in src/i18n/locales/*.ts (pricing, offerNames). */
export type PlanId = "monthly" | "yearly";

export type Plan = { id: PlanId; price: number; perDay: number; period: "month" | "year" };

export const TRIAL_PRICE = 7;
export const ORDER_BUMP_PRICE = 9;

export const PLANS: Plan[] = [
  { id: "monthly", price: 19, perDay: 0.63, period: "month" },
  { id: "yearly", price: 149, perDay: 0.41, period: "year" },
];

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;
