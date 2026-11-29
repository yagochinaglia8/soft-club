import { Video } from "@/components/ui/Media";
import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

export function RitualVideo() {
  const { t } = useI18n();
  return (
    <section className="py-16 lg:py-32">
      <div className="container-soft">
        <div className="relative overflow-hidden rounded-[2.75rem] bg-ink p-3 text-cream sm:p-4">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <Reveal className="grain group relative aspect-video overflow-hidden rounded-[2rem]">
              <Video
                file="ritual.mp4"
                poster="ritual-poster.jpg"
                ratio="16:9"
                tone="lilac"
                label={t.ritual.videoLabel}
                className="absolute inset-0"
              />
              <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/40 px-3 py-1.5 text-xs text-cream backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose" /> 05:00
              </span>
            </Reveal>

            <Reveal delay={150} className="px-4 pb-6 lg:px-6 lg:pb-0">
              <p className="text-xs uppercase tracking-[0.2em] text-cream/60">{t.ritual.eyebrow}</p>
              <h2 className="mt-4 text-4xl leading-[1.04] [text-wrap:balance] sm:text-5xl">
                {t.ritual.title1}
                <br />
                <Accent>{t.ritual.title2}</Accent>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/70">{t.ritual.text}</p>
              <ul className="mt-6 space-y-2.5 text-[15px]">
                {t.ritual.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-lilac to-rose" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button to="/quiz" variant="soft" className="mt-8 w-full sm:w-auto">
                {t.ritual.cta} <Arrow />
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
