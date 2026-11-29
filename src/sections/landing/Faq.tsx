import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n";

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-24 py-20 lg:py-32">
      <div className="container-soft max-w-4xl">
        <SectionHeading eyebrow={t.faq.eyebrow} title1={t.faq.title} />
        <div className="divide-y divide-line border-y border-line">
          {t.faq.items.map((item, i) => (
            <div key={item.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg transition-colors hover:text-ink/70"
                aria-expanded={open === i}
              >
                {item.q}
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-xl text-muted transition-transform duration-300 ${
                    open === i ? "rotate-45 bg-blush" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <p className="overflow-hidden text-[15px] leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
