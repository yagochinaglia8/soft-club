import { Blob } from "@/components/ui/Blob";
import { Glow } from "@/components/ui/Glow";
import { Button, Arrow } from "@/components/ui/Button";
import { Sparkle } from "@/components/ui/Sparkle";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="dot-grid absolute inset-0 -z-10 opacity-60" />
      <Glow tone="lilac" className="absolute -left-48 top-10 -z-10 h-[520px] w-[520px]" />

      <div className="container-soft grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="animate-fade-up">
          <div className="mb-8 flex flex-wrap gap-2">
            <span className="pill">Wellness</span>
            <span className="pill">Daily rituals</span>
            <span className="pill">Women 30–55+</span>
          </div>
          <h1 className="text-[3.2rem] leading-[0.98] sm:text-7xl lg:text-[5.4rem]">
            Age softly.
            <br />
            <span className="bg-gradient-to-r from-lilac via-rose to-[#EFA98A] bg-clip-text text-transparent">Live fully.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
            Soft Club turns how you feel into 15-minute daily rituals for skin, sleep, movement and mind — made for the
            woman you are becoming.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button to="/quiz">
              Find my Soft Plan <Arrow />
            </Button>
            <span className="text-sm text-muted">2-minute quiz · free</span>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-6 rounded-5xl bg-gradient-to-br from-white/80 to-blush/40 shadow-soft" />
      <Blob tone="rose" shape="lotus" blur={4} className="absolute inset-10 animate-breathe" />
      <Sparkle className="absolute right-10 top-12 h-9 w-9 text-white drop-shadow" />

      <div className="card absolute -left-2 top-16 w-44 animate-float p-4 sm:-left-8">
        <p className="text-xs text-muted">Soft Score</p>
        <p className="mt-1 text-3xl">
          84<span className="text-base text-muted"> /100</span>
        </p>
        <svg viewBox="0 0 120 30" className="mt-2 h-7 w-full text-rose" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 24 C 20 22, 30 10, 48 14 S 80 26, 96 10 L 118 6" strokeLinecap="round" />
        </svg>
      </div>

      <div className="card absolute bottom-16 right-0 w-48 p-4 [animation-delay:-4s] animate-float sm:-right-6">
        <p className="text-xs text-muted">Deep sleep</p>
        <p className="mt-1 text-3xl">
          7h40<span className="text-base text-muted"> avg</span>
        </p>
        <div className="mt-3 flex h-8 items-end gap-1">
          {[40, 55, 35, 70, 60, 85, 75].map((h, i) => (
            <span key={i} className="flex-1 rounded-full bg-lilac/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      <div className="glass absolute bottom-6 left-10 flex items-center gap-3 rounded-full px-4 py-2 text-sm shadow-soft">
        <span className="h-2 w-2 rounded-full bg-mint" /> Morning glow ritual · 5 min
      </div>
    </div>
  );
}
