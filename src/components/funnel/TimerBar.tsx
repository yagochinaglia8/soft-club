import { Icon } from "@/components/ui/Icon";
import { pad, splitTime, useAnalysisTimer } from "@/lib/urgency";
import { useI18n } from "@/i18n";

/**
 * Fixed bar above the logo in the funnel: the real 20-minute timer that holds her bonuses.
 * Purple → pink gradient. When it ends it says so (the €7 trial stays available).
 */
export function TimerBar() {
  const { t } = useI18n();
  const timer = useAnalysisTimer();
  const { m, s } = splitTime(timer.left);
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-[linear-gradient(90deg,#9D88D8_0%,#B7A6E3_35%,#E4A3B4_100%)] pt-[env(safe-area-inset-top,0px)] text-ink shadow-[0_8px_24px_-12px_rgba(157,136,216,.8)]">
      <div className="mx-auto flex h-11 max-w-3xl items-center justify-center gap-2.5 px-4 text-[13px] font-semibold sm:text-sm">
        <Icon name="clock" className="h-4 w-4 shrink-0" />
        {timer.active ? (
          <>
            <span className="truncate">{t.urgency.timerLabel}</span>
            <span className="rounded-lg bg-white/70 px-2.5 py-1 font-display text-base font-normal tabular-nums leading-none">
              {pad(m)}:{pad(s)}
            </span>
          </>
        ) : (
          <span className="truncate">{t.urgency.timerGone}</span>
        )}
      </div>
    </div>
  );
}

/** Height of the bar, to push the funnel content down. */
export const TIMER_SPACE = "pt-[calc(44px+env(safe-area-inset-top,0px))]";
