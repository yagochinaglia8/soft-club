import { useState } from "react";
import { Blob, type BlobTone } from "./Blob";
import { useI18n } from "@/i18n";

/**
 * Real photos and videos live in /public/images and /public/videos as real files
 * (never .json pointers), so they work on GitHub and Vercel.
 * While a file is missing, a soft branded placeholder shows its filename and size,
 * so it’s easy to see exactly what to shoot. See public/images/README.md.
 */
const base = import.meta.env.BASE_URL;
export const imageUrl = (file: string) => `${base}images/${file}`;
export const videoUrl = (file: string) => `${base}videos/${file}`;

const pos = (cls: string) => (/(^|\s)absolute(\s|$)/.test(cls) ? "" : "relative");

const PLACEHOLDER_BG: Record<BlobTone, string> = {
  rose: "from-blush via-cream to-peach",
  lilac: "from-lavender via-cream to-blush",
  sage: "from-sage via-cream to-butter",
  peach: "from-peach via-cream to-blush",
  butter: "from-butter via-cream to-sage",
};

function Placeholder({
  kind,
  file,
  ratio,
  tone,
  label,
  bare,
  chipTop,
}: {
  bare?: boolean;
  chipTop?: boolean;
  kind: "photo" | "video";
  file: string;
  ratio: string;
  tone: BlobTone;
  label?: string;
}) {
  const { t } = useI18n();
  return (
    <div className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${PLACEHOLDER_BG[tone]}`}>
      <Blob tone={tone} shape="orb" blur={10} className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 opacity-70" />
      {!bare && (
      <div className={`absolute inset-x-3 ${chipTop ? "top-3" : "bottom-3"} flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-[11px] text-ink/70 backdrop-blur`}>
        {kind === "video" ? (
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M6 4.5v11l9-5.5-9-5.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="2.5" y="5" width="15" height="11" rx="2.5" />
            <circle cx="10" cy="10.5" r="3" />
            <path d="M7 5l1.2-2h3.6L13 5" />
          </svg>
        )}
        <span className="truncate">
          {label ?? (kind === "video" ? t.media.video : t.media.photo)} · {file} · {ratio}
        </span>
      </div>
      )}
    </div>
  );
}

type Common = {
  file: string;
  ratio: string;
  alt?: string;
  tone?: BlobTone;
  className?: string;
  label?: string;
  /** Placeholder without the filename chip (for tiny slots like avatars) */
  bare?: boolean;
  /** Show the placeholder chip at the top instead of the bottom */
  chipTop?: boolean;
};

/** A real photo with a branded fallback. The parent sets the size/aspect ratio. */
export function Photo({ file, ratio, alt = "", tone = "rose", className = "", label, bare, chipTop }: Common) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={`${pos(className)} overflow-hidden ${className}`}>
      {missing ? (
        <Placeholder kind="photo" file={file} ratio={ratio} tone={tone} label={label} bare={bare} chipTop={chipTop} />
      ) : (
        <img
          src={imageUrl(file)}
          alt={alt}
          loading="lazy"
          onError={() => setMissing(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
      )}
    </div>
  );
}

/** Muted autoplay loop video (like a moving photo). Falls back to the poster, then the placeholder. */
export function Video({ file, poster, ratio, tone = "rose", className = "", label, chipTop }: Common & { poster?: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={`${pos(className)} overflow-hidden ${className}`}>
      {missing ? (
        poster ? (
          <Photo file={poster} ratio={ratio} tone={tone} label={label} chipTop={chipTop} className="absolute inset-0" />
        ) : (
          <Placeholder kind="video" file={file} ratio={ratio} tone={tone} label={label} chipTop={chipTop} />
        )
      ) : (
        <video
          src={videoUrl(file)}
          poster={poster ? imageUrl(poster) : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setMissing(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
