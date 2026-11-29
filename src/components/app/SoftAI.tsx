import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n";
import { GotaGlow } from "@/components/ui/Logo";

type Msg = { role: "user" | "assistant"; content: string };

/**
 * Soft AI — member assistant.
 * Suggested questions answer instantly (written in the locale files).
 * Free questions go to /api/ask (Vercel function → Claude). Needs ANTHROPIC_API_KEY in Vercel.
 */
export function SoftAI() {
  const { t, locale } = useI18n();
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: t.ai.hello }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs, busy]);

  // Reset greeting when the language changes
  useEffect(() => setMsgs([{ role: "assistant", content: t.ai.hello }]), [t.ai.hello]);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    const preset = t.ai.suggestions.find((s) => s.q === q);
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    if (preset) {
      setBusy(true);
      setTimeout(() => {
        setMsgs((m) => [...m, { role: "assistant", content: preset.a }]);
        setBusy(false);
      }, 700);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: next.slice(1).slice(-10) }),
      });
      const data = res.ok ? await res.json() : null;
      setMsgs((m) => [...m, { role: "assistant", content: data?.answer || t.ai.error }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: t.ai.error }]);
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <section className="flex h-[min(70svh,620px)] flex-col overflow-hidden rounded-[2rem] bg-lavender shadow-soft">
      <header className="flex items-center gap-3 border-b border-white/60 px-5 py-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink"><GotaGlow className="h-5 w-5" /></span>
        <div>
          <p className="font-display text-lg leading-tight">{t.ai.title} <span className="font-sans text-xs text-muted">· {t.ai.status}</span></p>
          <p className="text-xs text-muted">{t.ai.subtitle}</p>
        </div>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
        {msgs.map((m, i) => (
          <p
            key={i}
            className={`w-fit max-w-[85%] animate-[fadeUp_.3s_ease-out_both] whitespace-pre-line px-4 py-3 text-[15px] leading-relaxed ${
              m.role === "user" ? "ml-auto rounded-3xl rounded-br-md bg-ink text-cream" : "rounded-3xl rounded-bl-md bg-white shadow-sm"
            }`}
          >
            {m.content}
          </p>
        ))}
        {busy && <p className="w-fit animate-pulse rounded-3xl bg-white px-4 py-3 text-sm text-muted">{t.ai.thinking}</p>}
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {t.ai.suggestions.map((s) => (
              <button key={s.q} onClick={() => ask(s.q)} className="rounded-full bg-white px-3.5 py-2 text-left text-sm shadow-sm transition hover:bg-cream">
                {s.q}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/60 p-3">
        <input
          id="soft-ai-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.ai.placeholder}
          maxLength={500}
          className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-3 text-base outline-none focus:border-rose"
        />
        <button type="submit" disabled={busy || !input.trim()} className="rounded-full bg-ink px-5 text-sm text-cream transition disabled:opacity-40">
          {t.ai.send}
        </button>
      </form>
      <p className="px-4 pb-3 text-center text-[11px] text-muted">{t.ai.disclaimer}</p>
    </section>
  );
}
