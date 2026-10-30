import { Blob } from "@/components/ui/Blob";
import { Sparkle } from "@/components/ui/Sparkle";
import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

const CARDS = [
  { tone: "rose" as const, shape: "wave" as const, offset: "" },
  { tone: "lilac" as const, shape: "lotus" as const, offset: "sm:mt-10" },
  { tone: "peach" as const, shape: "peak" as const, offset: "sm:mt-20" },
];

export function Problem() {
  const { t } = useI18n();
  return (
    <section className="py-24 lg:py-32">
      <div className="container-soft">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <Reveal>
            <h2 className="text-4xl leading-[1.04] [text-wrap:balance] sm:text-6xl">
              {t.problem.title1}
              <br />
              <Accent>{t.problem.title2}</Accent>
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-sm text-[15px] leading-relaxed text-muted">
            <span className="mb-2 block text-2xl text-rose">*</span>
            {t.problem.text}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={i} delay={i * 140} className={c.offset}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-5xl bg-white shadow-soft transition-transform duration-700 hover:-translate-y-2">
                <Blob
                  tone={c.tone}
                  shape={c.shape}
                  blur={7}
                  className="absolute inset-0 h-full w-full scale-110 transition-transform duration-[1.4s] group-hover:rotate-6 group-hover:scale-125"
                />
                <p className="absolute bottom-6 left-6 text-lg text-ink/80">{t.problem.cards[i]}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex items-center gap-3 text-sm text-muted">
          <Sparkle className="h-5 w-5 animate-spin text-ink [animation-duration:6s]" /> {t.problem.footer}
        </Reveal>
      </div>
    </section>
  );
}
