import { useEffect, useState } from "react";
import { Button, Arrow } from "@/components/ui/Button";
import { useI18n } from "@/i18n";

/** Bottom bar on phones that appears after the hero, so the CTA is always one tap away. */
export function StickyCta() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 600;
        setShow(window.scrollY > 700 && !nearEnd);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] transition-all duration-500 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="glass flex items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 shadow-soft">
        <span className="text-sm text-ink">{t.sticky.text}</span>
        <Button to="/analysis" className="!px-5 !py-2.5 text-sm">
          {t.sticky.cta} <Arrow />
        </Button>
      </div>
    </div>
  );
}
