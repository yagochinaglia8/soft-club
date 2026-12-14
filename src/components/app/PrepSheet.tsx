import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Sheet } from "./Sheet";
import { useI18n } from "@/i18n";

/** Short checklist before a program starts (face, body or calm), based on the program. */
export function PrepSheet({ kind, onClose, onReady }: { kind: "face" | "body" | "calm" | null; onClose: () => void; onReady: () => void }) {
  const { t } = useI18n();
  const items = kind ? t.prep[kind] : [];
  const [checked, setChecked] = useState<number[]>([]);
  useEffect(() => setChecked([]), [kind]);
  const all = items.length > 0 && checked.length === items.length;
  return (
    <Sheet open={!!kind} onClose={onClose} label={t.prep.title}>
      <div className="p-6">
        <p className="text-3xl">{kind === "body" ? "🧘‍♀️" : kind === "calm" ? "🕯️" : "🫧"}</p>
        <h2 className="mt-3 text-[1.8rem] leading-tight">{t.prep.title}</h2>
        <p className="mt-1 text-sm text-muted">{t.prep.text}</p>
        <ul className="mt-5 space-y-2">
          {items.map((it, i) => {
            const on = checked.includes(i);
            return (
              <li key={it}>
                <button
                  onClick={() => setChecked((c) => (on ? c.filter((x) => x !== i) : [...c, i]))}
                  className={`flex w-full items-center gap-3 rounded-2xl p-3.5 text-left text-[15px] transition ${on ? "bg-[#EAF4EE]" : "bg-white"}`}
                  aria-pressed={on}
                >
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs ${on ? "border-ink bg-ink text-cream" : "border-line"}`}>{on ? "✓" : ""}</span>
                  {it}
                </button>
              </li>
            );
          })}
        </ul>
        <Button className="mt-6 w-full" disabled={!all} onClick={onReady}>{t.prep.ready}</Button>
        <button onClick={onReady} className="mt-2 w-full py-2 text-sm text-muted">{t.prep.skip}</button>
      </div>
    </Sheet>
  );
}
