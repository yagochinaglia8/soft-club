import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n";

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "how", label: t.nav.how },
    { id: "pillars", label: t.nav.pillars },
    { id: "app", label: t.nav.app },
    { id: "pricing", label: t.nav.pricing },
    { id: "faq", label: t.nav.faq },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled ? "glass shadow-soft" : ""
        }`}
      >
        <span className="shrink-0 sm:hidden"><Logo size="sm" /></span>
        <span className="hidden sm:block"><Logo /></span>
        <ul className="hidden items-center gap-1 rounded-full bg-white/50 p-1 text-sm lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full px-4 py-2 text-muted transition hover:bg-white hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden sm:block"><LanguageSwitcher /></span>
          <Button to="/login" variant="ghost" className="whitespace-nowrap !px-3 !py-2 text-[12.5px] sm:!px-5 sm:!py-2.5 sm:text-sm">
            {t.nav2.login}
          </Button>
          <Button to="/analysis" className="whitespace-nowrap !px-3 !py-2 text-[12.5px] sm:!px-5 sm:!py-2.5 sm:text-sm">
            <span className="sm:hidden">{t.nav2.diagnosis}</span>
            <span className="hidden sm:inline">{t.nav.cta}</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}
