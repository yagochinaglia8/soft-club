import type { ReactNode } from "react";

/**
 * Emotional emphasis: Fraunces italic on 1–3 words of a title (brand book p.18–19).
 * Text is always Ink — never Rose/Lilac or gradient text on light backgrounds.
 */
export function Accent({ children }: { children: ReactNode; gradient?: boolean }) {
  return <em className="font-display italic">{children}</em>;
}

/** Renders *text* as italic emphasis inside a translated string. */
export function rich(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className="font-display italic">
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    )
  );
}
