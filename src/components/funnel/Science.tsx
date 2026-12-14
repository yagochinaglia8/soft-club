import { Reveal } from "@/lib/motion";
import { rich } from "@/components/ui/Accent";
import { useI18n } from "@/i18n";

/**
 * Independent research about the methods in the plan (not about Soft Club itself).
 * Numbers come straight from the published papers:
 * - Alam et al., JAMA Dermatology 2018: estimated age 50.8 → 49.6 (week 8) → 48.1 (week 20)
 * - Oyetakin White et al., Clin Exp Dermatol 2015: good sleepers 30% greater barrier recovery at 72 h
 * - Sundelin et al., Sleep 2013: sleep deprived faces rated with more swollen eyes, darker circles, more fine lines
 */
const AGES = [50.8, 49.6, 48.1];

export function Science({ poorSleep }: { poorSleep: boolean }) {
  const { t } = useI18n();
  const s = t.resultX;
  const y = (v: number) => 18 + ((51.5 - v) / 4) * 82;

  return (
    <section className="mt-12">
      <p className="eyebrow">{s.scienceEyebrow}</p>
      <h2 className="mt-3 text-[1.9rem] leading-[1.1] [text-wrap:balance] sm:text-4xl">{rich(s.scienceTitle)}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{s.scienceText}</p>

      {/* Face exercise study */}
      <Reveal className="mt-6 rounded-[2rem] bg-white/85 p-6 shadow-soft">
        <span className="rounded-full bg-blush px-3 py-1 text-xs">{s.faceStudy.tag}</span>
        <h3 className="mt-3 text-xl leading-snug">{s.faceStudy.title}</h3>
        <div className="mt-4 flex items-end gap-4">
          <svg viewBox="0 0 300 120" className="w-full" role="img" aria-label={s.faceStudy.axis}>
            <defs>
              <linearGradient id="ageLine" x1="0" x2="1">
                <stop offset="0" stopColor="#B7A6E3" />
                <stop offset="1" stopColor="#E4A3B4" />
              </linearGradient>
            </defs>
            {[51, 50, 49, 48].map((v) => (
              <g key={v}>
                <line x1="34" x2="292" y1={y(v)} y2={y(v)} stroke="#EDE6EE" />
                <text x="0" y={y(v) + 4} fontSize="10" fill="#8A8190">{v}</text>
              </g>
            ))}
            <path d={AGES.map((v, i) => `${i ? "L" : "M"} ${50 + i * 115} ${y(v)}`).join(" ")} fill="none" stroke="url(#ageLine)" strokeWidth="3.5" strokeLinecap="round" className="draw" />
            {AGES.map((v, i) => (
              <g key={i}>
                <circle cx={50 + i * 115} cy={y(v)} r="6" fill="#fff" stroke={i === 2 ? "#E4A3B4" : "#B7A6E3"} strokeWidth="3" />
                <text x={50 + i * 115} y={y(v) - 12} fontSize="12" fontWeight="600" textAnchor="middle" fill="#1F1A24">{v.toFixed(1)}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-1 flex justify-between pl-8 text-[11px] text-muted">
          {s.faceStudy.points.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        <p className="mt-1 text-[11px] text-muted">{s.faceStudy.axis}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink/80">{s.faceStudy.text}</p>
        <p className="mt-3 text-[11px] italic text-muted">{s.faceStudy.source}</p>
      </Reveal>

      {/* Sleep study */}
      <Reveal className={`mt-4 rounded-[2rem] p-6 shadow-soft ${poorSleep ? "bg-lavender ring-2 ring-lilac" : "bg-white/85"}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs">{s.sleepStudy.tag}</span>
          {poorSleep && <span className="rounded-full bg-ink px-3 py-1 text-xs text-cream">{s.forYou}</span>}
        </div>
        <h3 className="mt-3 text-xl leading-snug">{s.sleepStudy.title}</h3>
        <div className="mt-5 space-y-3">
          {[
            { label: s.sleepStudy.good, v: 130, c: "from-lilac to-rose" },
            { label: s.sleepStudy.poor, v: 100, c: "from-line to-line" },
          ].map((b) => (
            <div key={b.label}>
              <div className="flex justify-between text-xs">
                <span>{b.label}</span>
                <span className="font-semibold">{b.v === 130 ? "+30%" : ""}</span>
              </div>
              <div className="mt-1 h-3 rounded-full bg-white/70">
                <span className={`block h-full origin-left animate-[grow_1.2s_ease-out_both] rounded-full bg-gradient-to-r ${b.c}`} style={{ width: `${(b.v / 130) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink/80">{s.sleepStudy.text}</p>
        <p className="mt-3 text-[11px] italic text-muted">{s.sleepStudy.source}</p>
      </Reveal>

      {/* Fatigue study */}
      <Reveal className="mt-4 rounded-[2rem] bg-white/85 p-6 shadow-soft">
        <span className="rounded-full bg-peach px-3 py-1 text-xs">{s.fatigueStudy.tag}</span>
        <h3 className="mt-3 text-xl leading-snug">{s.fatigueStudy.title}</h3>
        <ul className="mt-4 grid grid-cols-3 gap-2 text-center">
          {s.fatigueStudy.points.map((p, i) => (
            <li key={p} className="rounded-2xl bg-shell p-3">
              <span className="mx-auto mb-2 block h-8 w-8 rounded-full" style={{ background: ["#F6D5DC", "#E3DBF5", "#FBE3D2"][i] }} />
              <span className="text-xs leading-snug">{p}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-ink/80">{s.fatigueStudy.text}</p>
        <p className="mt-3 text-[11px] italic text-muted">{s.fatigueStudy.source}</p>
      </Reveal>
    </section>
  );
}

/** Radar chart of the 6 glow areas: today (filled) and potential (outline). */
export function GlowRadar({ dims, labels }: { dims: { id: string; now: number; potential: number }[]; labels: Record<string, string> }) {
  const cx = 150, cy = 140, R = 100;
  const pt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / dims.length - Math.PI / 2;
    return [cx + Math.cos(a) * R * (v / 100), cy + Math.sin(a) * R * (v / 100)];
  };
  const poly = (key: "now" | "potential") => dims.map((d, i) => pt(i, d[key]).join(",")).join(" ");
  return (
    <svg viewBox="0 0 300 285" className="mx-auto w-full max-w-sm" role="img">
      {[25, 50, 75, 100].map((r) => (
        <polygon key={r} points={dims.map((_, i) => pt(i, r).join(",")).join(" ")} fill="none" stroke="#EDE6EE" />
      ))}
      {dims.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#EDE6EE" />;
      })}
      <polygon points={poly("potential")} fill="rgba(228,163,180,.12)" stroke="#E4A3B4" strokeWidth="2" strokeDasharray="5 4" />
      <polygon points={poly("now")} fill="rgba(183,166,227,.45)" stroke="#9D88D8" strokeWidth="2.5" className="animate-[fadeUp_.8s_ease-out_both]" />
      {dims.map((d, i) => {
        const [x, y] = pt(i, 122);
        return (
          <text key={d.id} x={x} y={y} fontSize="11" textAnchor="middle" dominantBaseline="middle" fill="#4A4350">
            {labels[d.id]}
          </text>
        );
      })}
    </svg>
  );
}
