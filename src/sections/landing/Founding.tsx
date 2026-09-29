import { Sparkle } from "@/components/ui/Sparkle";

const PERKS = [
  { title: "Founding price, forever", text: "Lock in your price for as long as you stay." },
  { title: "Shape the club", text: "Vote on the next programs and rituals." },
  { title: "Private circle", text: "A small, kind community of women at your stage." },
];

export function Founding() {
  return (
    <section className="py-24">
      <div className="container-soft">
        <div className="card grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Sparkle className="h-8 w-8 text-rose" />
            <h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Join the founding circle</h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              Soft Club is just opening its doors. The first members help shape what it becomes.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {PERKS.map((p) => (
              <div key={p.title} className="rounded-3xl bg-shell p-6">
                <p className="text-lg leading-snug">{p.title}</p>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
