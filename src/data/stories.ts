/**
 * Member stories (testimonials).
 * The section stays hidden on the site while this list is empty.
 * Add ONLY real stories, with the member’s permission. Photo goes in public/images/.
 *
 * Example:
 * { name: "Anna, 47", city: "Lisbon", photo: "story-anna.jpg",
 *   quote: { en: "…", pt: "…", es: "…", fr: "…", de: "…", it: "…" } },
 */
import type { Locale } from "@/i18n";

export type Story = { name: string; city?: string; photo?: string; quote: Partial<Record<Locale, string>> & { en: string } };

export const STORIES: Story[] = [];
