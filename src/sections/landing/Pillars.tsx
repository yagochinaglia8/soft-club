import { PILLARS } from "@/data/pillars";
import { Blob } from "@/components/ui/Blob";
import { Photo } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

export function Pillars() {
  const { t } = useI18n();
  return (
    <section id="pillars" className="scroll-mt-24 bg-shell/60 py-20 lg:py-32">
      <div className="container-soft">
        <SectionHeading
          eyebrow={t.pillars.eyebrow}
          title1={t.pillars.title1}
          title2={t.pillars.title2}
          aside={t.pillars.aside}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => {
            const copy = t.pillars.items[p.id];
            return (
              <Reveal key={p.id} delay={(i % 3) * 110}>
                <article className="card group relative h-full overflow-hidden p-3 transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="relative">
                    <Photo file={p.image} ratio="4:3" tone={p.tone} className="aspect-[4/3] rounded-[1.6rem]" />
                    <div className="absolute -bottom-6 right-5 h-16 w-16 rounded-full bg-white/90 p-2 shadow-soft backdrop-blur">
                      <Blob tone={p.tone} shape={p.shape} blur={4} className="h-full w-full transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" />
                    </div>
                  </div>
                  <div className="p-5 pt-6">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] ${
                        p.skin ? "bg-blush text-ink" : "bg-sage text-ink"
                      }`}
                    >
                      {p.skin ? t.pillars.skinTag : t.pillars.bodyTag}
                    </span>
                    <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted">{copy.short}</p>
                    <h3 className="mt-2 text-2xl">{copy.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.description}</p>
                    {!p.skin && <p className="mt-3 text-sm text-ink">✦ {copy.why}</p>}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
