import { Photo } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/lib/motion";
import { useI18n } from "@/i18n";

/** Editorial lifestyle collage — the main branding moment of the page. */
const TILES = [
  { file: "gallery-1.jpg", ratio: "4:5", tone: "peach", cls: "col-span-2 row-span-2 md:col-span-2 md:row-span-2" },
  { file: "gallery-2.jpg", ratio: "1:1", tone: "rose", cls: "col-span-1 row-span-1" },
  { file: "gallery-3.jpg", ratio: "4:5", tone: "sage", cls: "col-span-1 row-span-2" },
  { file: "gallery-4.jpg", ratio: "1:1", tone: "lilac", cls: "col-span-1 row-span-1" },
  { file: "gallery-5.jpg", ratio: "16:9", tone: "butter", cls: "col-span-2 row-span-1 md:col-span-4" },
] as const;

export function Gallery() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-soft">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title1={t.gallery.title1}
          title2={t.gallery.title2}
          aside={t.gallery.aside}
        />
        <div className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-4">
          {TILES.map((tile, i) => (
            <Reveal key={tile.file} delay={i * 90} className={tile.cls}>
              <figure className="grain group relative h-full overflow-hidden rounded-4xl">
                <Photo file={tile.file} ratio={tile.ratio} tone={tile.tone} className="absolute inset-0" />
                <figcaption className="absolute left-4 top-4 rounded-full bg-white/75 px-3 py-1 text-xs text-ink backdrop-blur">
                  {t.gallery.captions[i]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
