/**
 * URGENCY & SCARCITY — keep these TRUE.
 * In the EU, fake countdowns or fake "only X left" are illegal (Unfair Commercial Practices Directive).
 * Everything here is real by construction:
 *  - ANALYSIS_TIMER: starts when she opens the skin analysis. While it runs, the 3 bonuses are included
 *    and the PDF order bump costs bumpPrice. When it ends, they really go away (the €7 trial stays).
 *  - FOUNDING_ENDS: the date the founding price really ends. After it, the countdown hides itself.
 *  - FOUNDING_SPOTS: real number of founding spots left. null = not shown.
 */
export const ANALYSIS_TIMER = { minutes: 20, bumpPrice: 5 };

export const FOUNDING_ENDS = "2026-12-31T23:59:59+01:00";

export const FOUNDING_SPOTS: { total: number; left: number | null } = { total: 500, left: null };
