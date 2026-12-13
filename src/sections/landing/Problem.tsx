import { Photo } from "@/components/ui/Media";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal } from "@/lib/motion";
import { rich } from "@/components/ui/Accent";
import { useI18n } from "@/i18n";

/** Photos: public/images/problem-1.jpg (morning), problem-2.jpg (afternoon), problem-3.jpg (night), 4:5. */
const CARDS = [
  { tone: "peach" as const, offset: "" },
  { tone: "lilac" as const, offset: "sm:mt-10" },
  { tone: "rose" as const, offset: "sm:mt-20" },
];

/** Identification: the everyday moments she recognises herself in. */
export function Problem() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-soft">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <Reveal>
            <h2 className="text-[2rem] leading-[1.12] [text-wrap:balance] sm:text-5xl">
              {rich(t.problem.title)}
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-md text-[16px] leading-relaxed text-muted">
            {t.problem.text}
          </Reveal>
        </div>

        {/* Horizontal swipe on phones, 3 columns on desktop */}
        <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {CARDS.map((c, i) => (
            <Reveal key={i} delay={i * 140} className={`w-[72%] shrink-0 snap-center sm:w-auto ${c.offset}`}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-soft transition-transform duration-700 hover:-translate-y-2 sm:rounded-5xl">
                <Photo file={`problem-${i + 1}.jpg`} ratio="4:5" tone={c.tone} className="absolute inset-0 transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 text-lg font-medium leading-snug text-white drop-shadow">{t.problem.cards[i]}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex items-start gap-3 text-[15px] text-ink">
          <Sparkle className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-rose [animation-duration:6s]" /> {t.problem.footer}
        </Reveal>
      </div>
    </section>
  );
}
