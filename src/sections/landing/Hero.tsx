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

export function Hero() {
  const { t } = useI18n();
  const y = useParallax(0.12);

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
      <div className="dot-grid absolute inset-0 -z-10 opacity-60" />
      <Glow tone="lilac" className="absolute -left-48 top-10 -z-10 h-[560px] w-[560px] animate-drift" />
      <Glow
        tone="peach"
        className="absolute -right-40 top-64 -z-10 h-[480px] w-[480px] animate-drift [animation-delay:-6s]"
      />

      <div className="container-soft grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="stagger">
          <div className="mb-7 flex flex-wrap gap-2">
            {t.hero.tags.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-[3rem] leading-[0.98] [text-wrap:balance] sm:text-7xl lg:text-[5.2rem]">
            {t.hero.title1}
            <br />
            <Accent gradient>{t.hero.title2}</Accent>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">{t.hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button to="/quiz" className="!px-8 !py-4 text-base">
              {t.hero.cta} <Arrow />
            </Button>
            <span className="text-sm text-muted">{t.hero.note}</span>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {MEMBERS.map((m, i) => (
                <Photo
                  key={m}
                  file={m}
                  ratio="1:1"
                  tone={MEMBER_TONES[i]}
                  bare
                  className="h-11 w-11 rounded-full border-2 border-cream"
                />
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
    <div className="relative mx-auto w-full max-w-[500px] animate-fade-up [animation-delay:.2s]">
      {/* Main video frame — 4:5 vertical, like an Instagram reel */}
      <div className="grain relative aspect-[4/5] overflow-hidden rounded-[2.75rem] shadow-soft ring-1 ring-white/70">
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

      <Blob
        tone="rose"
        shape="lotus"
        blur={6}
        className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 animate-breathe opacity-90 sm:-right-14"
      />
      <Sparkle className="absolute right-8 top-16 h-8 w-8 text-white drop-shadow" />

      <div
        className="card absolute -left-3 top-14 w-40 p-4 sm:-left-10 sm:w-44"
        style={{ transform: `translateY(${-y * 0.4}px)` }}
      >
        <p className="text-xs text-muted">{t.hero.cardScore}</p>
        <p className="mt-1 text-3xl">
          <CountUp to={84} />
          <span className="text-base text-muted"> /100</span>
        </p>
        <svg viewBox="0 0 120 30" className="mt-2 h-7 w-full text-rose" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 24 C 20 22, 30 10, 48 14 S 80 26, 96 10 L 118 6" strokeLinecap="round" className="draw" />
        </svg>
      </div>

      <div
        className="card absolute -right-3 bottom-24 w-44 p-4 sm:-right-10 sm:w-48"
        style={{ transform: `translateY(${y * 0.3}px)` }}
      >
        <p className="text-xs text-muted">{t.hero.cardSleep}</p>
        <p className="mt-1 text-3xl">
          7h40<span className="text-base text-muted"> {t.hero.cardSleepUnit}</span>
        </p>
        <div className="mt-3 flex h-8 items-end gap-1">
          {[40, 55, 35, 70, 60, 85, 75].map((h, i) => (
            <span
              key={i}
              className="flex-1 origin-bottom animate-fade-up rounded-full bg-lilac/70"
              style={{ height: `${h}%`, animationDelay: `${0.6 + i * 0.07}s` }}
            />
          ))}
        </div>
      </div>

      <div className="glass absolute -bottom-4 left-6 flex items-center gap-3 rounded-full px-4 py-2.5 text-sm shadow-soft">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
          <span className="relative h-2 w-2 rounded-full bg-mint" />
        </span>
        {t.hero.chip}
      </div>
    </div>
  );
}
