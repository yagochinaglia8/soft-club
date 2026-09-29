import { SectionHeading } from "@/components/ui/SectionHeading";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { StatCard, Bars, Wave } from "@/components/dashboard/StatCard";
import { ProgramCard } from "@/components/dashboard/ProgramCard";
import { RhythmGauge } from "@/components/dashboard/RhythmGauge";
import { LogoMark } from "@/components/ui/Logo";
import { Blob } from "@/components/ui/Blob";

export function AppPreview() {
  return (
    <section id="app" className="scroll-mt-24 py-24">
      <div className="container-soft">
        <SectionHeading
          eyebrow="The Soft Club app"
          title={
            <>
              Your body changes
              <br /> throughout the week
            </>
          }
          aside="A daily score only tells part of the story. Soft Club maps your sleep, energy and mood over time — and adjusts your rituals when your state changes."
        />

        {/* Device frame */}
        <div className="relative rounded-5xl bg-gradient-to-br from-lavender via-cream to-blush p-2 shadow-soft sm:p-3">
          <div className="overflow-hidden rounded-[2rem] bg-shell/80">
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <LogoMark />
              <div className="hidden gap-1 rounded-full bg-white/70 p-1 text-xs sm:flex">
                {["Today", "Program", "Progress", "Circle"].map((t, i) => (
                  <span key={t} className={`rounded-full px-4 py-1.5 ${i === 0 ? "bg-ink text-cream" : "text-muted"}`}>
                    {t}
                  </span>
                ))}
              </div>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-blush text-xs">A</span>
            </div>

            <div className="grid gap-4 px-4 pb-4 sm:px-6 sm:pb-6 lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-4">
                <DayStrip />
                <div className="grid grid-cols-2 gap-3">
                  <StatCard label="Calm minutes" value="23" unit="min">
                    <Bars values={[30, 45, 25, 60, 40, 70, 90, 55, 65, 80, 50, 75]} />
                  </StatCard>
                  <StatCard label="Sleep score" value="84" unit="/100">
                    <Wave color="text-lilac" />
                  </StatCard>
                  <StatCard label="Energy today" value="76" unit="%">
                    <Wave />
                  </StatCard>
                  <StatCard label="Glow streak" value="12" unit="days">
                    <Bars values={[100, 100, 100, 100, 100, 100, 100]} color="bg-rose/60" />
                  </StatCard>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-4xl bg-gradient-to-b from-blush to-peach p-5">
                <Blob tone="rose" shape="lotus" blur={7} className="absolute inset-x-0 top-6 mx-auto h-56 w-56 animate-breathe" />
                <p className="relative text-sm">Today’s focus</p>
                <div className="relative mt-48 text-center">
                  <p className="text-4xl">Glow</p>
                  <p className="text-xs text-ink/60">Skin & Face · 5 min</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 border-t border-line bg-white/50 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_2.2fr_1fr] lg:items-center">
              <div>
                <p className="text-xl">Program</p>
                <div className="mt-3 space-y-2 text-xs">
                  {[
                    ["Session length", "15 min"],
                    ["Rituals done", "18 / 28"],
                    ["Focus", "Skin · Sleep"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between rounded-full bg-white px-3 py-2">
                      <span className="text-muted">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <ProgramCard title="Morning Glow" progress="3 / 5" tone="rose" shape="lotus" />
                <ProgramCard title="Deep Rest" progress="1 / 5" tone="lilac" shape="wave" />
                <ProgramCard title="Soft Strength" progress="0 / 5" tone="sage" shape="peak" />
              </div>
              <RhythmGauge value={3.8} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
