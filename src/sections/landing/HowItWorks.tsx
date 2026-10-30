import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Media";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

const TONES = ["lilac", "rose", "sage"] as const;

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="how" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-soft">
        <SectionHeading eyebrow={t.how.eyebrow} title1={t.how.title1} title2={t.how.title2} aside={t.how.aside} />
        <div className="grid gap-5 md:grid-cols-3">
          {t.how.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 130}>
              <article className="card group h-full overflow-hidden p-3">
                <Photo
                  file={`step-${i + 1}.jpg`}
                  ratio="4:3"
                  tone={TONES[i]}
                  className="aspect-[4/3] rounded-[1.6rem]"
                />
                <div className="p-5">
                  {/* Steps are a real sequence, so they keep their number */}
                  <span className="text-sm tabular-nums text-muted">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
