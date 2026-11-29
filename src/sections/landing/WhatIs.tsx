import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

const ICONS = [
  // play
  <path key="a" d="M8 6.5v11l9-5.5-9-5.5z" fill="currentColor" />,
  // heart / face
  <path key="b" d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  // chat
  <path key="c" d="M5 6.5h14v9H10l-4 3v-3H5z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />,
  // chart
  <path key="d" d="M5 18l4-5 3 3 6-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
];
const BG = ["bg-blush", "bg-peach", "bg-lavender", "bg-sage"];

/** Says plainly what the product is — for people seeing it for the first time. */
export function WhatIs() {
  const { t } = useI18n();
  return (
    <section className="pb-16 pt-6 sm:pb-24">
      <div className="container-soft">
        <Reveal className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl sm:rounded-5xl sm:p-10">
          <p className="eyebrow">{t.whatIs.eyebrow}</p>
          <h2 className="mt-3 text-3xl leading-[1.08] [text-wrap:balance] sm:text-5xl">
            {t.whatIs.title1} <Accent>{t.whatIs.title2}</Accent>
          </h2>
          <ul className="mt-7 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {t.whatIs.items.map((item, i) => (
              <li key={item.title} className="flex gap-4 rounded-3xl bg-shell/70 p-4 sm:flex-col sm:p-5">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-ink ${BG[i]}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    {ICONS[i]}
                  </svg>
                </span>
                <span>
                  <span className="block text-[17px] leading-snug">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Button to="/quiz" variant="ghost" className="mt-7 w-full sm:w-auto">
            {t.whatIs.cta} <Arrow />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
