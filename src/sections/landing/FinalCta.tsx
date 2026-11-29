import { Photo } from "@/components/ui/Media";
import { Button, Arrow } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Accent";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

export function FinalCta() {
  const { t } = useI18n();
  return (
    <section className="pb-24">
      <div className="container-soft">
        <Reveal className="grain relative overflow-hidden rounded-[2.75rem]">
          <Photo file="cta.jpg" ratio="16:9" tone="lilac" className="absolute inset-0" label=" " bare />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-cream/10" />
          <div className="relative max-w-lg px-6 py-16 sm:px-14 sm:py-24">
            <h2 className="text-4xl leading-[1.05] [text-wrap:balance] sm:text-5xl">
              <Accent>{t.finalCta.title}</Accent>
            </h2>
            <p className="mt-4 text-[15px] text-muted">{t.finalCta.text}</p>
            <Button to="/quiz" className="mt-8 w-full !px-8 !py-4 text-base sm:w-auto">
              {t.finalCta.cta} <Arrow />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
