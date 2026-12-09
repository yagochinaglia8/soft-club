import { TESTIMONIALS } from "@/data/testimonials";
import { Photo } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n";

const TONES = ["rose", "lilac", "peach", "sage", "butter"] as const;

/**
 * Testimonials as images in an endless carousel that never stops (no pause on hover).
 * Add the image files listed in src/data/testimonials.ts to public/images/testimonials/.
 */
export function Testimonials() {
  const { t } = useI18n();
  const half = Math.ceil(TESTIMONIALS.length / 2);
  const rows = [TESTIMONIALS.slice(0, half), TESTIMONIALS.slice(half)].filter((r) => r.length);

  return (
    <section id="testimonials" className="scroll-mt-24 overflow-hidden py-20 lg:py-28">
      <div className="container-soft">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title1={t.testimonials.title1} title2={t.testimonials.title2} aside={t.testimonials.aside} />
      </div>
      <div className="mask-fade-x space-y-4" aria-label={t.testimonials.eyebrow}>
        {rows.map((row, r) => {
          const loop = [...row, ...row, ...row, ...row];
          return (
            <div key={r} className={`flex w-max gap-4 ${r % 2 ? "animate-marquee-reverse" : "animate-marquee"}`}>
              {loop.map((file, i) => (
                <Photo
                  key={`${file}-${i}`}
                  file={file}
                  ratio="4:5"
                  tone={TONES[(i + r) % TONES.length]}
                  alt=""
                  className="aspect-[4/5] w-[62vw] max-w-[260px] shrink-0 rounded-3xl shadow-soft sm:w-[240px]"
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
