import { Photo } from "@/components/ui/Media";
import { rich } from "@/components/ui/Accent";
import { Logo } from "@/components/ui/Logo";
import { Glow } from "@/components/ui/Glow";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

/** The brand manifesto (brand book p.05), on Lavender, with a portrait. */
export function Founder() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-lavender/70 py-20 lg:py-32">
      <Glow tone="rose" className="absolute -bottom-40 -right-32 h-[460px] w-[460px] animate-drift" />
      <div className="container-soft relative grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-sm lg:order-2">
          <Photo file="founder.jpg" ratio="4:5" tone="peach" className="grain aspect-[4/5] rounded-[2.5rem] shadow-soft" />
        </Reveal>
        <Reveal delay={120} className="lg:order-1">
          <p className="eyebrow">{t.founder.eyebrow}</p>
          <div className="mt-6 space-y-1.5 font-display text-[1.45rem] font-light leading-[1.4] text-ink sm:text-[1.9rem]">
            {t.founder.lines.map((line, i) => (
              <p key={i}>{rich(line)}</p>
            ))}
          </div>
          <div className="mt-8">
            <Logo to={null} size="sm" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
