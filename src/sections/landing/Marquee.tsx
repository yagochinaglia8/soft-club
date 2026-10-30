import { Sparkle } from "@/components/ui/Sparkle";
import { useI18n } from "@/i18n";

/** Endless band of ritual names — the list is doubled so the loop is seamless. */
export function Marquee() {
  const { t } = useI18n();
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="mask-fade-x overflow-hidden border-y border-line bg-white/40 py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-2xl text-ink/80 sm:text-3xl">
            <span className={i % 2 ? "font-display font-light italic" : ""}>{item}</span>
            <Sparkle className="h-4 w-4 text-rose" />
          </span>
        ))}
      </div>
    </div>
  );
}
