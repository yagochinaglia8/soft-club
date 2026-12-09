import { useEffect, useState } from "react";
import { Photo } from "@/components/ui/Media";
import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

/**
 * The deliverable, shown plainly: real photos, step by step, inside the app.
 * The phone mockup cycles through 3 sample steps.
 */
export function PhotoRoutine() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const steps = t.routines["face-wake"].steps;

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % steps.length), 3200);
    return () => clearInterval(id);
  }, [steps.length]);

  return (
    <section className="py-16 lg:py-32">
      <div className="container-soft">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-5 py-10 text-cream sm:px-10 lg:px-14 lg:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
            <Reveal className="mx-auto w-[min(76vw,310px)]">
              {/* Phone mockup with a photo routine */}
              <div className="rounded-[2.6rem] bg-white/10 p-2.5">
                <div className="overflow-hidden rounded-[2.1rem] bg-cream text-ink">
                  <div className="flex items-center justify-between px-4 pb-2 pt-4 text-[11px] text-muted">
                    <span>{t.routines["face-wake"].title}</span>
                    <span>{t.photoRoutine.stepLabel.replace("{n}", String(step + 1)).replace("{total}", String(steps.length))}</span>
                  </div>
                  <div className="mx-4 flex gap-1">
                    {steps.map((_, i) => (
                      <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-rose" : "bg-line"}`} />
                    ))}
                  </div>
                  <div className="relative mx-4 mt-3 aspect-[4/5] overflow-hidden rounded-2xl">
                    {steps.map((s, i) => (
                      <div key={s.title} className={`absolute inset-0 transition-opacity duration-700 ${i === step ? "opacity-100" : "opacity-0"}`}>
                        <Photo file={`routines/face-wake-${i + 1}.jpg`} ratio="4:5" tone={(["rose", "peach", "lilac", "sage"] as const)[i % 4]} className="absolute inset-0" />
                      </div>
                    ))}
                    <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] tabular-nums">00:40</span>
                  </div>
                  <div className="px-4 pb-5 pt-3">
                    <p className="font-display text-lg leading-tight">{steps[step].title}</p>
                    <p className="mt-1 min-h-[3.2em] text-[13px] leading-snug text-muted">{steps[step].text}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <p className="eyebrow !text-cream/70">{t.photoRoutine.eyebrow}</p>
              <h2 className="mt-4 text-4xl leading-[1.06] [text-wrap:balance] sm:text-5xl">
                {t.photoRoutine.title1}
                <br />
                <Accent>{t.photoRoutine.title2}</Accent>
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-cream/75">{t.photoRoutine.text}</p>
              <ul className="mt-6 space-y-3 text-[15px]">
                {t.photoRoutine.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <span className="text-rose">
                      <Icon name="drop" className="h-4 w-4" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <Button to="/analysis" variant="glow" className="mt-8 w-full sm:w-auto">
                {t.photoRoutine.cta} <Arrow />
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
