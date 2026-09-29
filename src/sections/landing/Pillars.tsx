import { PILLARS } from "@/data/pillars";
import { Blob } from "@/components/ui/Blob";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Pillars() {
  return (
    <section id="pillars" className="scroll-mt-24 bg-shell/60 py-24">
      <div className="container-soft">
        <SectionHeading
          eyebrow="Six pillars"
          title={
            <>
              More than skin.
              <br /> The whole you.
            </>
          }
          aside="Ageing touches everything — so Soft Club does too. Your plan focuses on the three pillars that matter most to you right now."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <article key={p.id} className="card group relative overflow-hidden p-7">
              <Blob
                tone={p.tone}
                shape={p.shape}
                blur={7}
                className="absolute -right-10 -top-10 h-48 w-48 transition-transform duration-700 group-hover:scale-110"
              />
              <p className="relative text-xs uppercase tracking-[0.18em] text-muted">{p.short}</p>
              <h3 className="relative mt-24 text-2xl">{p.name}</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
