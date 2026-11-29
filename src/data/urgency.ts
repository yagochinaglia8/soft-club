/**
 * URGENCY & SCARCITY — keep these TRUE.
 * In the EU, fake countdowns or fake "only X left" are illegal (Unfair Commercial Practices Directive).
 * Everything here is real by construction:
 *  - FOUNDING_ENDS: the date the founding price really ends. After it, the countdown hides itself.
 *    → Raise the prices in data/plans.ts on that date (or change the date).
 *  - FOUNDING_SPOTS: real number of founding spots left. null = not shown.
 *  - QUIZ_BONUS: quiz finishers get the PDF order bump cheaper for a limited time.
 *    The price really goes back to normal when the timer ends.
 */
export const FOUNDING_ENDS = "2026-12-31T23:59:59+01:00";

export const FOUNDING_SPOTS: { total: number; left: number | null } = { total: 500, left: null };

export const QUIZ_BONUS = {
  minutes: 15,
  /** Order bump price while the quiz timer runs (normal price: ORDER_BUMP_PRICE) */
  bumpPrice: 5,
};
