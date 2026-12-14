/** Prices in EUR. Names and copy live in src/i18n/locales/*.ts. */
export type PlanId = "monthly" | "lifetime";

export type Plan = { id: PlanId; price: number; perDay?: number; period: "month" | "once" };

/**
 * Entry offer: the first month costs €7 (full access), then €19 a month. Cancel anytime.
 * 100% refund if she asks within the first REFUND_DAYS days.
 */
export const TRIAL_PRICE = 7;
export const REFUND_DAYS = 3;
/** @deprecated kept for old imports: the refund window, in days */
export const TRIAL_DAYS = REFUND_DAYS;

/** Order bump (PDF) in the checkout */
export const ORDER_BUMP_PRICE = 9;

export const PLANS: Plan[] = [
  { id: "monthly", price: 19, perDay: 0.63, period: "month" },
  /** Lifetime access: one payment, no subscription */
  { id: "lifetime", price: 97, period: "once" },
];

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id) ?? PLANS[0];

/**
 * Bonuses included with the trial when she starts within the analysis timer (data/urgency.ts).
 * These are real deliverables you must create (PDF photo guides). Copy lives in locales (bonuses).
 */
export const BONUSES = ["depuff", "neck", "shopping"] as const;
export type BonusId = (typeof BONUSES)[number];

/** In-app upsells (sold to members who already bought). */
export const UPSELLS = {
  sculpt: { price: 19, image: "upsell-sculpt.jpg" },
  map: { price: ORDER_BUMP_PRICE, image: "upsell-map.jpg" },
} as const;
export type UpsellId = keyof typeof UPSELLS;
