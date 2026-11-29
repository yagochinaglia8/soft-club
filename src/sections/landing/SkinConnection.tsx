import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

const DOT = ["bg-rose", "bg-mint", "bg-lilac", "bg-peach"];

/** Explains why Pilates & stretching are in a skin app, so the offer doesn't feel loose. */
export function SkinConnection() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-soft">
        <SectionHeading eyebrow={t.skin.eyebrow} title1={t.skin.title1} title2={t.skin.title2} aside={t.skin.aside} />

        <Reveal className="mb-8 rounded-[2rem] bg-white/70 p-5 shadow-soft sm:p-6">
          <div className="flex items-end justify-between gap-3">
            <p className="text-xl sm:text-2xl">{t.skin.split}</p>
            <p className="text-right text-xs text-muted sm:text-sm">{t.skin.splitText}</p>
          </div>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-line">
            <span className="h-full w-[70%] origin-left animate-[grow_1.6s_ease-out_both] bg-gradient-to-r from-blush to-rose" />
            <span className="h-full w-[30%] origin-left animate-[grow_1.2s_1.2s_ease-out_both] bg-gradient-to-r from-sage to-mint" />
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {t.skin.points.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120} className="card p-6 sm:p-7">
              <span className={`block h-2.5 w-2.5 rounded-full ${DOT[i]}`} />
              <h3 className="mt-5 text-xl leading-snug sm:text-2xl">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
