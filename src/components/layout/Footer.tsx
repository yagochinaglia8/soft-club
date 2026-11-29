import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line pb-28 pt-12 md:pb-12">
      <div className="container-soft flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted">{t.footer.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
          <a href="#" className="hover:text-ink">Instagram</a>
          <a href="#" className="hover:text-ink">{t.footer.terms}</a>
          <a href="#" className="hover:text-ink">{t.footer.privacy}</a>
          <span className="select-all">hello@softclub.co</span>
          <LanguageSwitcher />
        </div>
      </div>
      <p className="container-soft mt-10 text-xs text-muted/80">
        © {new Date().getFullYear()} <span translate="no">Soft Club Wellness</span>. {t.footer.disclaimer}
      </p>
    </footer>
  );
}
