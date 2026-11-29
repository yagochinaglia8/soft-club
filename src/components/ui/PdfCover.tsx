import { Blob } from "./Blob";

/** Small book-cover mockup for the PDF products (order bump & in-app upsell). */
export function PdfCover({ title, tag = "PDF", className = "" }: { title: string; tag?: string; className?: string }) {
  return (
    <div
      className={`relative aspect-[3/4] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cream via-blush to-peach shadow-[6px_8px_20px_-6px_rgba(31,26,36,.35)] ring-1 ring-white ${className}`}
    >
      <Blob tone="rose" shape="lotus" blur={4} className="absolute -bottom-3 left-1/2 h-3/4 w-3/4 -translate-x-1/2" />
      <span className="absolute inset-y-0 left-0 w-1.5 bg-ink/10" />
      <span className="absolute left-2.5 top-2 rounded bg-ink px-1 text-[7px] font-medium tracking-wider text-cream">{tag}</span>
      <p className="absolute inset-x-2.5 top-6 font-display text-[10px] font-light italic leading-tight text-ink">{title}</p>
    </div>
  );
}
