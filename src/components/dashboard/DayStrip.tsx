import { useI18n } from "@/i18n";

const DAYS = [
  { d: 12, w: "mon", dots: ["bg-rose", "bg-lilac"] },
  { d: 13, w: "tue", dots: ["bg-mint", "bg-rose", "bg-lilac"] },
  { d: 14, w: "wed", dots: ["bg-rose", "bg-mint"] },
  { d: 15, w: "thu", dots: ["bg-lilac"] },
  { d: 16, w: "fri", dots: [] },
  { d: 17, w: "sat", dots: [] },
  { d: 18, w: "sun", dots: [] },
];

export function DayStrip({ active = 2 }: { active?: number }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between gap-1 rounded-full bg-white/70 p-1.5">
      {DAYS.map((day, i) => (
        <div
          key={day.d}
          className={`flex min-w-0 flex-1 flex-col items-center rounded-full py-2 transition ${
            i === active ? "bg-ink text-cream" : i > active ? "text-muted/60" : "text-ink"
          }`}
        >
          <span className="text-base leading-none sm:text-lg">{day.d}</span>
          <span className="mt-1 text-[10px] opacity-70">{t.app.days[i]}</span>
          <span className="mt-1 flex h-1.5 gap-0.5">
            {day.dots.map((c, j) => (
              <span key={j} className={`h-1 w-1 rounded-full ${c}`} />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
