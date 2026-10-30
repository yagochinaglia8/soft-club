import { Photo } from "@/components/ui/Media";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

/** Brand manifesto with a portrait — the human side of the brand. */
export function Founder() {
  const { t } = useI18n();
  return (
    <section className="bg-shell/60 py-24 lg:py-32">
      <div className="container-soft grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md">
          <Photo
            file="founder.jpg"
            ratio="4:5"
            tone="peach"
            className="grain aspect-[4/5] rounded-[2.75rem] shadow-soft"
          />
          <Sparkle className="absolute -top-3 right-3 h-10 w-10 animate-spin sm:-right-3 text-rose [animation-duration:10s]" />
        </Reveal>
        <Reveal delay={150}>
          <p className="eyebrow">{t.founder.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-light italic leading-[1.08] [text-wrap:balance] sm:text-5xl">
            {t.founder.title}
          </h2>
          <div className="mt-6 max-w-[34rem] space-y-4 text-[17px] leading-relaxed text-muted">
            {t.founder.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-3 text-sm text-ink">
            <span className="h-px w-10 bg-ink/40" /> {t.founder.sign}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
