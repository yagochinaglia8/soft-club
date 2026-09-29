import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
      </div>
      {aside && <p className="max-w-sm text-[15px] leading-relaxed text-muted md:justify-self-end">{aside}</p>}
    </div>
  );
}
