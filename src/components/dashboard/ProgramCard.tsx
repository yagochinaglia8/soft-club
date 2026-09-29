import { Blob, type BlobTone, type BlobShape } from "@/components/ui/Blob";

export function ProgramCard({
  title,
  progress,
  tone,
  shape,
  locked = false,
  className = "",
}: {
  title: string;
  progress: string;
  tone: BlobTone;
  shape: BlobShape;
  locked?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-4xl bg-white shadow-soft ${className}`}>
      <Blob
        tone={tone}
        shape={shape}
        blur={7}
        className={`absolute inset-0 h-full w-full translate-y-6 scale-110 ${locked ? "opacity-40 grayscale" : ""}`}
      />
      <div className="relative flex items-start justify-between p-4">
        <div>
          <p className="text-[15px] leading-tight">{title}</p>
          <p className="mt-0.5 text-xs text-muted">{progress}</p>
        </div>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/80 text-xs">{locked ? "🔒" : "›"}</span>
      </div>
    </div>
  );
}
