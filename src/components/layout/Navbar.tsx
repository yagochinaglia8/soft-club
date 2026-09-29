import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#pillars", label: "Pillars" },
  { href: "#app", label: "The app" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-300 ${
          scrolled ? "glass shadow-soft" : ""
        }`}
      >
        <Logo />
        <ul className="hidden items-center gap-1 rounded-full bg-white/50 p-1 text-sm md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-4 py-2 text-muted transition hover:bg-white hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button to="/quiz" className="!px-5 !py-2.5 text-sm">
          Start quiz
        </Button>
      </nav>
    </header>
  );
}
