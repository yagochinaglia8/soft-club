/** Prices in EUR. Names and copy live in src/i18n/locales/*.ts (pricing, offerNames, upsells). */
export type PlanId = "monthly" | "yearly";

export type Plan = { id: PlanId; price: number; perDay: number; period: "month" | "year" };

/** Entry offer: pay €7, full access for 3 days, 100% refund if she doesn't love it. */
export const TRIAL_PRICE = 7;
export const TRIAL_DAYS = 3;

/** Order bump (PDF) in the checkout */
export const ORDER_BUMP_PRICE = 9;

export const PLANS: Plan[] = [
  { id: "monthly", price: 19, perDay: 0.63, period: "month" },
  { id: "yearly", price: 149, perDay: 0.41, period: "year" },
];

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;

/** In-app upsells (sold to members who already bought). Copy lives in locales (upsells). */
export const UPSELLS = {
  sculpt: { price: 19, image: "upsell-sculpt.jpg" },
  map: { price: ORDER_BUMP_PRICE, image: "upsell-map.jpg" },
} as const;
export type UpsellId = keyof typeof UPSELLS;
