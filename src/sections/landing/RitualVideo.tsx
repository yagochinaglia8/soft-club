import { Video } from "@/components/ui/Media";
import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

/** Vertical 9:16 routine video, like the app on her phone (brand book p.21: video is always vertical). */
export function RitualVideo() {
  const { t } = useI18n();
  return (
    <section className="py-16 lg:py-32">
      <div className="container-soft">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-5 py-10 text-cream sm:px-10 lg:px-14 lg:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
            <Reveal className="mx-auto w-[min(72vw,300px)]">
              <div className="grain relative aspect-[9/16] overflow-hidden rounded-[2.25rem] ring-[6px] ring-white/10">
                <Video file="ritual.mp4" poster="ritual-poster.jpg" ratio="9:16" tone="lilac" label={t.ritual.videoLabel} chipTop className="absolute inset-0" />
                <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-ink/45 px-3 py-1.5 text-xs text-cream backdrop-blur">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose" /> 05:00
                </span>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <p className="eyebrow !text-cream/70">{t.ritual.eyebrow}</p>
              <h2 className="mt-4 text-4xl leading-[1.06] [text-wrap:balance] sm:text-5xl">
                {t.ritual.title1}
                <br />
                <Accent>{t.ritual.title2}</Accent>
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-cream/75">{t.ritual.text}</p>
              <ul className="mt-6 space-y-3 text-[15px]">
                {t.ritual.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <span className="text-rose">
                      <Icon name="drop" className="h-4 w-4" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <Button to="/quiz" variant="glow" className="mt-8 w-full sm:w-auto">
                {t.ritual.cta} <Arrow />
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
