import { Blob } from "@/components/ui/Blob";
import { Sparkle } from "@/components/ui/Sparkle";

const CARDS = [
  { tone: "rose" as const, shape: "wave" as const, label: "A restless morning" },
  { tone: "lilac" as const, shape: "lotus" as const, label: "A heavy afternoon" },
  { tone: "peach" as const, shape: "peak" as const, label: "A sleepless night" },
];

export function Problem() {
  return (
    <section className="py-24">
      <div className="container-soft">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h2 className="text-4xl leading-[1.05] sm:text-6xl">
            Ageing well shouldn’t be
            <br /> one-size-fits-all
          </h2>
          <div className="max-w-sm text-[15px] leading-relaxed text-muted">
            <span className="mb-2 block text-2xl text-rose">*</span>
            Expensive creams, intense workouts and strict diets ignore how you actually feel. Your body changes every
            day — your care should too.
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {CARDS.map((c, i) => (
            <div
              key={c.label}
              className={`group relative aspect-[4/5] overflow-hidden rounded-5xl bg-white shadow-soft transition-transform duration-500 hover:-translate-y-2 ${
                ["", "sm:mt-8", "sm:mt-16"][i]
              }`}
            >
              <Blob tone={c.tone} shape={c.shape} blur={7} className="absolute inset-0 h-full w-full scale-125" />
              <p className="absolute bottom-6 left-6 text-lg text-ink/80">{c.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-16 flex items-center gap-3 text-sm text-muted">
          <Sparkle className="h-5 w-5 text-ink" /> Soft Club responds to you — not the other way around.
        </p>
      </div>
    </section>
  );
}
