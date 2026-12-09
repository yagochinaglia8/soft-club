import { GotaGlow } from "./Logo";

/**
 * Product cover in the brand style (brand book p.25 · "Glow Face Map"):
 * pastel Glow background, wordmark, Fraunces title with an italic word, drop seal at the foot.
 */
export function PdfCover({ title, tag = "PDF", className = "", mini = false }: { title: string; tag?: string; className?: string; mini?: boolean }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <div
      translate="no"
      className={`notranslate relative aspect-[3/4] shrink-0 overflow-hidden rounded-xl bg-[linear-gradient(160deg,#F6D5DC_0%,#E3DBF5_70%,#F6D5DC_100%)] p-[9%] shadow-[6px_10px_22px_-8px_rgba(31,26,36,.35)] ring-1 ring-white ${className}`}
    >
      <span className="absolute inset-y-0 left-0 w-[5%] bg-ink/10" />
      <p className="font-display text-[clamp(5px,0.9vw,8px)] leading-none text-ink">
        soft <em>club</em>
      </p>
      <p className="mt-[14%] font-sans text-[clamp(4px,0.6vw,6px)] font-semibold uppercase tracking-[0.2em] text-ink/70">{tag}</p>
      {!mini && <p className="mt-[4%] font-display text-[clamp(8px,1.4vw,12px)] font-light leading-[1.05] text-ink">
        {words.join(" ")} <em>{last}</em>
      </p>}
      <span className="absolute bottom-[7%] right-[8%] grid h-[26%] w-[34%] place-items-center rounded-full border border-ink/40">
        <GotaGlow className="h-[55%] w-[50%]" tone="ink" />
      </span>
    </div>
  );
}
