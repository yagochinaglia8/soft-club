import { useState } from "react";
import { FAQ } from "@/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-24 py-24">
      <div className="container-soft max-w-4xl">
        <SectionHeading eyebrow="Questions" title="Soft answers" />
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((item, i) => (
            <div key={item.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg"
                aria-expanded={open === i}
              >
                {item.q}
                <span className={`text-2xl text-muted transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-[15px] leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
