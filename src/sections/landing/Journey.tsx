import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useScrollProgress } from "@/lib/motion";
import { useI18n } from "@/i18n";

const DOTS = ["bg-lavender", "bg-blush", "bg-peach", "bg-sage"];

/**
 * First month as a timeline that draws itself as she scrolls:
 * the line grows with the scroll and each week rises in when the line reaches it.
 */
export function Journey() {
  const { t } = useI18n();
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const ref = useScrollProgress<HTMLOListElement>((p) => {
    items.current.forEach((el, i) => {
      if (!el) return;
      const at = (i + 0.35) / t.journey.weeks.length;
      el.classList.toggle("week-in", p >= at * 0.92);
    });
  }, 0.8, 0.45);

  return (
    <section className="py-20 lg:py-32">
      <div className="container-soft">
        <SectionHeading eyebrow={t.journey.eyebrow} title1={t.journey.title1} title2={t.journey.title2} aside={t.journey.aside} />
        <ol ref={ref} className="journey relative grid gap-10 md:grid-cols-4 md:gap-6" style={{ ["--p" as string]: 0 }}>
          {/* track + animated line (vertical on phones, horizontal on desktop) */}
          <span aria-hidden="true" className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px bg-line md:left-3 md:right-3 md:top-[11px] md:h-px md:w-auto" />
          <span aria-hidden="true" className="journey-line absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-lilac via-rose to-mint md:left-3 md:right-3 md:top-[10px] md:h-[2px] md:w-auto md:bg-gradient-to-r" />
          {t.journey.weeks.map((w, i) => (
            <li key={w.label} ref={(el) => (items.current[i] = el)} className="week relative pl-10 md:pl-0 md:pt-12">
              <span className={`week-dot absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full ring-4 ring-cream ${DOTS[i]}`}>
                <span className="h-2 w-2 rounded-full bg-ink/70" />
              </span>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{w.label}</p>
              <h3 className="mt-2 text-2xl">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
