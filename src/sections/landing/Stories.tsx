import { STORIES } from "@/data/stories";
import { Photo } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

/** Real member stories. Hidden until src/data/stories.ts has entries. */
export function Stories() {
  const { t, locale } = useI18n();
  if (STORIES.length === 0) return null;
  return (
    <section className="py-24 lg:py-32">
      <div className="container-soft">
        <SectionHeading eyebrow={t.stories.eyebrow} title1={t.stories.title} />
        <div className="grid gap-5 md:grid-cols-3">
          {STORIES.map((s, i) => (
            <Reveal key={s.name} delay={i * 120} className="card flex flex-col gap-6 p-7">
              <p className="font-display text-xl font-light italic leading-snug">“{s.quote[locale] ?? s.quote.en}”</p>
              <div className="mt-auto flex items-center gap-3">
                {s.photo && <Photo file={s.photo} ratio="1:1" bare className="h-11 w-11 rounded-full" />}
                <div>
                  <p className="text-sm">{s.name}</p>
                  {s.city && <p className="text-xs text-muted">{s.city}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
