import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    n: "01",
    title: "Take the 2-minute quiz",
    text: "Tell us about your sleep, energy, skin and the time you really have.",
  },
  {
    n: "02",
    title: "Get your Soft Plan",
    text: "We pick your 3 focus pillars and build a plan that fits your rhythm.",
  },
  {
    n: "03",
    title: "15 minutes a day",
    text: "Follow gentle guided rituals, track your Soft Score and watch it grow.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-24">
      <div className="container-soft">
        <SectionHeading
          eyebrow="How Soft Club works"
          title={
            <>
              Care that adapts
              <br /> as you do
            </>
          }
          aside="One simple membership that connects how you feel, your daily rituals and your progress over time."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="card p-8">
              <span className="text-sm text-muted">{s.n}</span>
              <h3 className="mt-10 text-2xl">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
