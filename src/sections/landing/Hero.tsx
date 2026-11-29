import { Blob } from "@/components/ui/Blob";
import { Glow } from "@/components/ui/Glow";
import { Button, Arrow } from "@/components/ui/Button";
import { Sparkle } from "@/components/ui/Sparkle";
import { Accent } from "@/components/ui/Accent";
import { Photo, Video } from "@/components/ui/Media";
import { CountUp, useParallax } from "@/lib/motion";
import { useI18n } from "@/i18n";

const MEMBERS = ["member-1.jpg", "member-2.jpg", "member-3.jpg", "member-4.jpg"];
const MEMBER_TONES = ["rose", "lilac", "peach", "sage"] as const;

/** Mobile-first: on a phone the headline, promise and CTA fit in the first screen; the video follows. */
export function Hero() {
  const { t } = useI18n();
  const y = useParallax(0.12);

  return (
    <section className="relative overflow-hidden pb-14 pt-24 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="dot-grid absolute inset-0 -z-10 opacity-60" />
      <Glow tone="lilac" className="absolute -left-48 top-0 -z-10 h-[520px] w-[520px] animate-drift" />
      <Glow tone="peach" className="absolute -right-40 top-72 -z-10 h-[460px] w-[460px] animate-drift [animation-delay:-6s]" />

      <div className="container-soft grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="stagger">
          <span className="pill !border-rose/40 !bg-white/80 !text-ink">
            <Sparkle className="h-3.5 w-3.5 text-rose" />
            {t.hero.pill}
          </span>
          <h1 className="mt-6 text-[2.75rem] leading-[1] [text-wrap:balance] min-[390px]:text-[3rem] sm:text-7xl lg:text-[5.2rem]">
            {t.hero.title1}
            <br />
            <Accent>{t.hero.title2}</Accent>
          </h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted sm:mt-7 sm:text-lg">{t.hero.text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
            <Button to="/quiz" className="w-full !px-6 !py-4 text-base sm:w-auto sm:!px-8">
              {t.hero.cta} <Arrow />
            </Button>
          </div>
          <p className="mt-3 text-center text-sm text-muted sm:text-left">{t.hero.note}</p>
          <div className="mt-7 flex items-center gap-4">
            <div className="flex -space-x-3">
              {MEMBERS.map((m, i) => (
                <Photo key={m} file={m} ratio="1:1" tone={MEMBER_TONES[i]} bare className="h-10 w-10 rounded-full border-2 border-cream" />
              ))}
            </div>
            <p className="max-w-[17rem] text-sm leading-snug text-muted">{t.hero.proof}</p>
          </div>
        </div>

        <HeroVisual y={y} />
      </div>
    </section>
  );
}

function HeroVisual({ y }: { y: number }) {
  const { t } = useI18n();
  return (
    <div className="relative mx-auto w-[88%] max-w-[460px] animate-fade-up [animation-delay:.2s] sm:w-full">
      <div className="grain relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-soft ring-1 ring-white/70">
        <Video
          file="hero.mp4"
          poster="hero-poster.jpg"
          ratio="4:5"
          tone="rose"
          label={t.hero.videoLabel}
          chipTop
          className="absolute inset-0 animate-kenburns"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
      </div>

      <Blob tone="rose" shape="lotus" blur={6} className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 animate-breathe opacity-90 sm:h-40 sm:w-40" />
      <Sparkle className="absolute right-7 top-16 h-7 w-7 text-white drop-shadow" />

      <div className="card absolute -left-5 top-14 w-36 p-3.5 sm:-left-10 sm:w-44 sm:p-4" style={{ transform: `translateY(${-y * 0.4}px)` }}>
        <p className="text-xs text-muted">{t.hero.cardScore}</p>
        <p className="mt-1 font-display text-2xl sm:text-3xl">
          <CountUp to={84} />
          <span className="text-sm text-muted sm:text-base"> /100</span>
        </p>
        <svg viewBox="0 0 120 30" className="mt-2 h-6 w-full text-rose" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 24 C 20 22, 30 10, 48 14 S 80 26, 96 10 L 118 6" strokeLinecap="round" className="draw" />
        </svg>
      </div>

      <div className="card absolute -right-5 bottom-20 w-40 p-3.5 sm:-right-10 sm:w-48 sm:p-4" style={{ transform: `translateY(${y * 0.3}px)` }}>
        <p className="text-xs text-muted">{t.hero.cardToday}</p>
        <p className="mt-1 text-[15px] leading-snug sm:text-base">{t.hero.cardTodayValue}</p>
        <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-line">
          <span className="h-full w-[70%] origin-left animate-[grow_1.4s_.6s_ease-out_both] bg-rose/70" />
          <span className="h-full w-[30%] origin-left animate-[grow_1s_1.6s_ease-out_both] bg-mint" />
        </div>
        <p className="mt-1.5 text-[11px] text-muted">15 min</p>
      </div>

      <div className="glass absolute -bottom-4 left-4 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[13px] shadow-soft sm:left-6 sm:text-sm">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
          <span className="relative h-2 w-2 rounded-full bg-mint" />
        </span>
        {t.hero.chip}
      </div>
    </div>
  );
}
