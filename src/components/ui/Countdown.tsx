import { FOUNDING_SPOTS } from "@/data/urgency";
import { fmt, useI18n } from "@/i18n";
import { Icon } from "./Icon";
import { pad, splitTime, useFoundingLeft, useQuizBonus } from "@/lib/urgency";

/** Real countdown to the end of the founding price. Hides itself when the date has passed. */
export function FoundingCountdown({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const { t } = useI18n();
  const left = useFoundingLeft();
  if (left <= 0) return null;
  const { d, h, m, s } = splitTime(left);
  const box = `rounded-lg px-1.5 py-0.5 tabular-nums ${dark ? "bg-white/15" : "bg-white"}`;
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm ${className}`}>
      <span className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-70" />
          <span className="relative h-2 w-2 rounded-full bg-rose" />
        </span>
        {t.urgency.foundingEnds}
      </span>
      <span className="flex gap-1 font-medium">
        <span className={box}>{d}{t.urgency.d}</span>
        <span className={box}>{pad(h)}{t.urgency.h}</span>
        <span className={box}>{pad(m)}{t.urgency.m}</span>
        <span className={box}>{pad(s)}{t.urgency.s}</span>
      </span>
      {FOUNDING_SPOTS.left !== null && (
        <span className={dark ? "text-cream/70" : "text-muted"}>
          · {fmt(t.urgency.spots, { left: FOUNDING_SPOTS.left, total: FOUNDING_SPOTS.total })}
        </span>
      )}
    </div>
  );
}

/** Sticky bar in the funnel showing the real quiz-bonus timer. */
export function QuizBonusBar() {
  const { t } = useI18n();
  const bonus = useQuizBonus();
  if (!bonus.active) return null;
  const { m, s } = splitTime(bonus.left);
  return (
    <div className="sticky top-[env(safe-area-inset-top,0px)] z-30 -mx-4 mb-4 flex items-center justify-center gap-2 bg-ink px-4 py-2.5 text-center text-[13px] text-cream sm:mx-0 sm:rounded-full">
      <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="h-4 w-4" /> {t.urgency.bonusHeld}</span>
      <span className="rounded-md bg-white/15 px-2 py-0.5 font-medium tabular-nums">
        {pad(m)}:{pad(s)}
      </span>
    </div>
  );
}
