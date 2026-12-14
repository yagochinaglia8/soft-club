import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Logo, GotaGlow } from "@/components/ui/Logo";
import { Glow } from "@/components/ui/Glow";
import { Button, Arrow } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n";

/**
 * Member login (magic link by email). In this MVP there is no account system yet:
 * the button just opens the member area on this device.
 */
export default function Login() {
  const { t } = useI18n();
  const L = t.login;
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <div className="relative min-h-[100svh] overflow-hidden">
      <Glow tone="lilac" className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-drift" />
      <Glow tone="peach" className="absolute -bottom-52 -right-40 h-[560px] w-[560px] animate-drift [animation-delay:-9s]" />
      <header className="relative z-10 mx-auto flex max-w-md items-center justify-between px-5 py-5">
        <Logo size="sm" />
        <LanguageSwitcher />
      </header>
      <main className="relative z-10 mx-auto max-w-md px-5 pb-16 pt-8">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white shadow-soft"><GotaGlow className="h-9 w-8" /></span>
        <h1 className="mt-6 text-4xl">{L.title}</h1>
        <p className="mt-2 text-muted">{L.text}</p>
        {sent ? (
          <div className="mt-8 rounded-3xl bg-white/85 p-5">
            <p className="text-[15px]">{L.sent}</p>
            <Button to="/app" className="mt-5 w-full">{L.open} <Arrow /></Button>
            <p className="mt-3 text-xs text-muted">{L.demo}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8">
            <input
              id="login-email"
              required
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={L.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-3xl border border-white/70 bg-white/85 px-6 py-5 text-lg outline-none focus:border-rose focus:bg-white"
            />
            <Button type="submit" className="mt-4 w-full">{L.send} <Arrow /></Button>
          </form>
        )}
        <p className="mt-10 text-center text-sm text-muted">
          {L.noAccount}{" "}
          <Link to="/analysis" className="font-semibold text-ink underline underline-offset-4">{L.cta}</Link>
        </p>
      </main>
    </div>
  );
}
