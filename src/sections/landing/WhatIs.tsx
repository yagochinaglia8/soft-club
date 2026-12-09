import { Accent } from "@/components/ui/Accent";
import { Button, Arrow } from "@/components/ui/Button";
import { GotaGlow } from "@/components/ui/Logo";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

const ICONS = [
  // camera (real photos)
  <path key="a" d="M4 8.5h3l1.5-2h7L17 8.5h3V18H4zM12 15.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />,
  <path key="b" d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z" fill="none" stroke="currentColor" strokeWidth="1.5" />,
  <path key="c" d="M5 6.5h14v9H10l-4 3v-3H5z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />,
  <path key="d" d="M5 18l4-5 3 3 6-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
];
const BG = ["bg-blush", "bg-peach", "bg-lavender", "bg-sage"];

/** What the product is, in plain words — cards drop in one by one, plus the installable app. */
export function WhatIs() {
  const { t } = useI18n();
  return (
    <section className="pb-16 pt-6 sm:pb-24">
      <div className="container-soft">
        <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-soft sm:rounded-5xl sm:p-10">
          <Reveal>
            <p className="eyebrow">{t.whatIs.eyebrow}</p>
            <h2 className="mt-3 text-3xl leading-[1.08] [text-wrap:balance] sm:text-5xl">
              {t.whatIs.title1} <Accent>{t.whatIs.title2}</Accent>
            </h2>
          </Reveal>
          <ul className="mt-7 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {t.whatIs.items.map((item, i) => (
              <Reveal as="li" from="down" delay={i * 140} key={item.title} className="flex gap-4 rounded-3xl bg-shell/70 p-4 sm:flex-col sm:p-5">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-ink ${BG[i]}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    {ICONS[i]}
                  </svg>
                </span>
                <span>
                  <span className="block text-[17px] leading-snug">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>

          {/* The app on her phone — iPhone & Android */}
          <Reveal from="down" delay={560} className="mt-4 flex flex-col gap-5 overflow-hidden rounded-3xl bg-ink p-5 text-cream sm:flex-row sm:items-center sm:p-6">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[1.25rem] bg-cream shadow-glow">
              <GotaGlow className="h-9 w-8" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-2xl">{t.whatIs.installTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-cream/75">{t.whatIs.installText}</p>
            </div>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm">
                <PhoneIcon /> {t.whatIs.ios}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm">
                <PhoneIcon /> {t.whatIs.android}
              </span>
            </div>
          </Reveal>

          <Button to="/analysis" variant="ghost" className="mt-6 w-full sm:w-auto">
            {t.whatIs.cta} <Arrow />
          </Button>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M11 18h2" strokeLinecap="round" />
    </svg>
  );
}
