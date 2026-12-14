import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n";
import { GotaGlow } from "@/components/ui/Logo";

type Msg = { role: "user" | "assistant"; content: string };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/**
 * Soft AI: member assistant.
 * Topics with ready questions, suggestions while she types, quick follow ups after each answer.
 * Answers come from /api/ask (Claude grounded on api/_kb.js), or straight from the knowledge base without an API key.
 */
export function SoftAI() {
  const { t, locale } = useI18n();
  const A = t.aiX;
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: t.ai.hello }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [topic, setTopic] = useState(A.topics[0].id);
  const [focus, setFocus] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs, busy]);
  useEffect(() => setMsgs([{ role: "assistant", content: t.ai.hello }]), [t.ai.hello]);

  const allQs = useMemo(() => [...new Set([...A.topics.flatMap((x) => x.qs), ...t.ai.suggestions.map((s) => s.q)])], [A.topics, t.ai.suggestions]);
  const typed = norm(input.trim());
  const typeahead = typed.length >= 2 ? allQs.filter((q) => norm(q).includes(typed) || typed.split(" ").filter((w) => w.length > 3).some((w) => norm(q).includes(w))).slice(0, 4) : [];
  const current = A.topics.find((x) => x.id === topic) ?? A.topics[0];
  const asked = new Set(msgs.filter((m) => m.role === "user").map((m) => m.content));
  const followUps = current.qs.filter((q) => !asked.has(q)).slice(0, 3);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    const preset = t.ai.suggestions.find((s) => s.q === q);
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    if (preset) {
      setTimeout(() => {
        setMsgs((m) => [...m, { role: "assistant", content: preset.a }]);
        setBusy(false);
      }, 600);
      return;
    }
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
    <section className="flex h-[calc(100svh-190px)] max-h-[760px] min-h-[460px] flex-col overflow-hidden rounded-[2rem] bg-lavender shadow-soft sm:h-[min(72svh,680px)]">
      <header className="flex items-center gap-3 border-b border-white/60 px-5 py-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink"><GotaGlow className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg leading-tight">{t.ai.title} <span className="font-sans text-xs text-muted">· {t.ai.status}</span></p>
          <p className="truncate text-xs text-muted">{t.ai.subtitle}</p>
        </div>
        {msgs.length > 1 && (
          <button onClick={() => setMsgs([{ role: "assistant", content: t.ai.hello }])} className="rounded-full bg-white/70 px-3 py-1.5 text-xs">{A.clear}</button>
        )}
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
        {busy && (
          <p className="flex w-fit items-center gap-1.5 rounded-3xl bg-white px-4 py-3.5" aria-label={t.ai.thinking}>
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-[#9D88D8]" style={{ animationDelay: `${d * 0.15}s` }} />
            ))}
          </p>
        )}

        {/* Topics + questions (start), quick follow ups (after answers) */}
        {!busy && (
          <div className="pt-2">
            {msgs.length === 1 && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink/60">{A.topicsTitle}</p>}
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
              {A.topics.map((x) => (
                <button key={x.id} onClick={() => setTopic(x.id)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs transition ${topic === x.id ? "bg-ink text-cream" : "bg-white/70"}`}>
                  {x.label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {followUps.map((q) => (
                <button key={q} onClick={() => ask(q)} className="rounded-2xl bg-white px-3.5 py-2 text-left text-sm shadow-sm transition hover:bg-cream active:scale-[.98]">
                  {q}
                </button>
              ))}
              <button onClick={() => inputRef.current?.focus()} className="rounded-2xl border border-dashed border-ink/25 px-3.5 py-2 text-sm text-ink/70">✎ {A.more}</button>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Typeahead */}
      {focus && typeahead.length > 0 && (
        <div className="border-t border-white/60 bg-white/70 px-3 py-2">
          <p className="px-1 text-[10px] uppercase tracking-[0.15em] text-muted">{A.typeahead}</p>
          {typeahead.map((q) => (
            <button key={q} onMouseDown={(e) => e.preventDefault()} onClick={() => ask(q)} className="block w-full truncate rounded-xl px-2 py-2 text-left text-sm hover:bg-white">
              🔎 {q}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/60 p-3">
        <input
          ref={inputRef}
          id="soft-ai-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          placeholder={t.ai.placeholder}
          maxLength={500}
          enterKeyHint="send"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-3 text-base outline-none focus:border-rose"
        />
        <button type="submit" disabled={busy || !input.trim()} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-cream transition disabled:opacity-40" aria-label={t.ai.send}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      <p className="px-4 pb-3 text-center text-[11px] text-muted">{t.ai.disclaimer}</p>
    </section>
  );
}
