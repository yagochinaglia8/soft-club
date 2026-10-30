import type { ReactNode } from "react";
import { Reveal } from "@/lib/motion";
import { Accent } from "./Accent";

export function SectionHeading({
  eyebrow,
  title1,
  title2,
  aside,
}: {
  eyebrow?: string;
  title1: ReactNode;
  title2?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
      <Reveal>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="text-4xl leading-[1.04] [text-wrap:balance] sm:text-5xl lg:text-6xl">
          {title1}
          {title2 && (
            <>
              <br />
              <Accent>{title2}</Accent>
            </>
          )}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={120}>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted md:justify-self-end">{aside}</p>
        </Reveal>
      )}
    </div>
  );
}
