import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-soft flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted">Age softly, live fully. A wellbeing membership for women 30–55+.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-muted">
          <a href="#" className="hover:text-ink">Instagram</a>
          <a href="#" className="hover:text-ink">Terms</a>
          <a href="#" className="hover:text-ink">Privacy</a>
          <a href="mailto:hello@softclub.co" className="hover:text-ink">hello@softclub.co</a>
        </div>
      </div>
      <p className="container-soft mt-10 text-xs text-muted/80">
        © {new Date().getFullYear()} Soft Club. Soft Club is a wellbeing program and does not replace medical advice.
      </p>
    </footer>
  );
}
