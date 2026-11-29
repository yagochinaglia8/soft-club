import { SectionHeading } from "@/components/ui/SectionHeading";
import { DayStrip } from "@/components/dashboard/DayStrip";
import { StatCard, Bars, Wave } from "@/components/dashboard/StatCard";
import { ProgramCard } from "@/components/dashboard/ProgramCard";
import { RhythmGauge } from "@/components/dashboard/RhythmGauge";
import { LogoMark } from "@/components/ui/Logo";
import { Blob } from "@/components/ui/Blob";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

export function AppPreview() {
  const { t } = useI18n();
  return (
    <section id="app" className="scroll-mt-24 py-20 lg:py-32">
      <div className="container-soft">
        <SectionHeading eyebrow={t.app.eyebrow} title1={t.app.title1} title2={t.app.title2} aside={t.app.aside} />

        <Reveal className="relative rounded-5xl bg-gradient-to-br from-lavender via-cream to-blush p-2 shadow-soft sm:p-3">
          <div className="overflow-hidden rounded-[2rem] bg-shell/80">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <LogoMark />
              <div className="hidden gap-1 rounded-full bg-white/70 p-1 text-xs sm:flex">
                {t.app.tabs.map((tab, i) => (
                  <span key={tab} className={`rounded-full px-4 py-1.5 ${i === 0 ? "bg-ink text-cream" : "text-muted"}`}>
                    {tab}
                  </span>
                ))}
              </div>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-blush text-xs">C</span>
            </div>

            <div className="grid gap-4 px-4 pb-4 sm:px-6 sm:pb-6 lg:grid-cols-[1.6fr_1fr]">
              <div className="min-w-0 space-y-4">
                <DayStrip />
                <div className="grid grid-cols-2 gap-3">
                  <StatCard label={t.app.calm} value="23" unit="min">
                    <Bars values={[30, 45, 25, 60, 40, 70, 90, 55, 65, 80, 50, 75]} />
                  </StatCard>
                  <StatCard label={t.app.sleep} value="84" unit="/100">
                    <Wave color="text-lilac" />
                  </StatCard>
                  <StatCard label={t.app.energy} value="76" unit="%">
                    <Wave />
                  </StatCard>
                  <StatCard label={t.app.streak} value="12" unit={t.app.daysUnit}>
                    <Bars values={[100, 100, 100, 100, 100, 100, 100]} color="bg-rose/60" />
                  </StatCard>
                </div>
              </div>

              <div className="relative min-h-[300px] overflow-hidden rounded-4xl bg-gradient-to-b from-blush to-peach p-5">
                <Blob tone="rose" shape="lotus" blur={6} className="absolute inset-x-0 top-6 mx-auto h-56 w-56 animate-breathe" />
                <p className="relative text-sm">{t.app.focus}</p>
                <div className="absolute inset-x-0 bottom-6 text-center">
                  <p className="font-display text-5xl font-light italic">{t.app.focusName}</p>
                  <p className="text-xs text-ink/60">{t.app.focusMeta}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 border-t border-line bg-white/50 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_2.2fr_1fr] lg:items-center">
              <div>
                <p className="text-xl">{t.app.program}</p>
                <div className="mt-3 space-y-2 text-xs">
                  {t.app.programRows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 rounded-full bg-white px-3 py-2">
                      <span className="text-muted">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <ProgramCard title={t.app.programs.glowFace} progress="3 / 5" tone="rose" shape="lotus" />
                <ProgramCard title={t.app.programs.dePuff} progress="1 / 5" tone="peach" shape="orb" />
                <ProgramCard title={t.app.programs.pilates} progress="0 / 5" tone="sage" shape="peak" />
              </div>
              <RhythmGauge value={3.8} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="mx-auto mt-6 max-w-xl space-y-2.5 sm:mt-8">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink"><LogoMark className="h-3.5 w-3.5" /></span>
            {t.app.aiLabel}
          </p>
          <p className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md bg-ink px-4 py-3 text-[15px] text-cream">{t.app.aiQ}</p>
          <p className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-white px-4 py-3 text-[15px] shadow-soft">{t.app.aiA}</p>
        </Reveal>
      </div>
    </section>
  );
}
