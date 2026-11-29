import { Seal } from "@/components/ui/Seal";
import { Reveal } from "@/lib/motion";
import { FoundingCountdown } from "@/components/ui/Countdown";
import { useI18n } from "@/i18n";

export function Founding() {
  const { t } = useI18n();
  return (
    <section className="py-24">
      <div className="container-soft">
        <Reveal className="card grid gap-8 p-6 sm:gap-10 sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Seal text="FOUNDING MEMBER · SOFT CLUB · 2026 ·" className="h-24 w-24" />
            <h2 className="mt-6 text-4xl leading-[1.05] [text-wrap:balance] sm:text-5xl">{t.founding.title}</h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">{t.founding.text}</p>
            <FoundingCountdown className="mt-5" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {t.founding.perks.map((p) => (
              <div key={p.title} className="rounded-3xl bg-shell p-6 transition-colors duration-500 hover:bg-blush/50">
                <p className="text-lg leading-snug">{p.title}</p>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
