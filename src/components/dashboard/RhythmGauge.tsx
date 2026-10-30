import { useI18n } from "@/i18n";

/** Half-circle gauge showing weekly practice rhythm. */
export function RhythmGauge({ value, max = 7 }: { value: number; max?: number }) {
  const { t } = useI18n();
  const angle = -90 + (value / max) * 180;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 70" className="w-full max-w-[180px]">
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop offset="0" stopColor="#B7A6E3" />
            <stop offset="1" stopColor="#E4A3B4" />
          </linearGradient>
        </defs>
        <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#EDE7E1" strokeWidth="8" strokeLinecap="round" />
        <path
          d="M10 62 A50 50 0 0 1 110 62"
          fill="none"
          stroke="url(#gauge)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${(value / max) * 157} 157`}
        />
        <line
          x1="60"
          y1="62"
          x2="60"
          y2="22"
          stroke="#1F1A24"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${angle} 60 62)`}
        />
        <circle cx="60" cy="62" r="3" fill="#1F1A24" />
      </svg>
      <p className="text-xs text-muted">{t.app.rhythm}</p>
      <p className="text-2xl">
        {value}
        <span className="text-sm text-muted"> {t.app.perWeek}</span>
      </p>
    </div>
  );
}
