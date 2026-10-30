import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

const DOTS = ["bg-lavender", "bg-blush", "bg-peach", "bg-sage"];

/** Week-by-week expectations — a real sequence, so it is drawn as a timeline. */
export function Journey() {
  const { t } = useI18n();
  return (
    <section className="py-24 lg:py-32">
      <div className="container-soft">
        <SectionHeading
          eyebrow={t.journey.eyebrow}
          title1={t.journey.title1}
          title2={t.journey.title2}
          aside={t.journey.aside}
        />
        <ol className="relative grid gap-6 md:grid-cols-4">
          <span
            aria-hidden="true"
            className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-lilac via-rose to-mint md:left-3 md:right-3 md:top-[11px] md:h-px md:w-auto md:bg-gradient-to-r"
          />
          {t.journey.weeks.map((w, i) => (
            <Reveal as="li" key={w.label} delay={i * 140} className="relative pl-10 md:pl-0 md:pt-12">
              <span
                className={`absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full ring-4 ring-cream ${DOTS[i]}`}
              >
                <span className="h-2 w-2 rounded-full bg-ink/70" />
              </span>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{w.label}</p>
              <h3 className="mt-2 text-2xl">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
