/**
 * Funnel event tracking — placeholder.
 * Plug in Meta Pixel / GA4 / PostHog here. Every funnel step already calls track().
 */
type FunnelEvent =
  | "quiz_start"
  | "quiz_complete"
  | "lead"
  | "view_offer"
  | "initiate_checkout"
  | "purchase"
  | "upsell_accept"
  | "upsell_decline"
  | "downsell_demo";

export function track(event: FunnelEvent, data: Record<string, unknown> = {}) {
  if (import.meta.env.DEV) console.info("[track]", event, data);
  // window.fbq?.("trackCustom", event, data);
}
