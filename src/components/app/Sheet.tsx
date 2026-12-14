import { useEffect, useRef, type ReactNode } from "react";

/** Bottom sheet on phones, centered dialog on desktop. Closes with Escape or a tap outside. */
export function Sheet({ open, onClose, label, children, wide = false, tone = "bg-cream" }: { open: boolean; onClose: () => void; label: string; children: ReactNode; wide?: boolean; tone?: string }) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={label}>
      <button className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-label={label} tabIndex={-1} />
      <div className={`relative max-h-[92svh] w-full ${wide ? "max-w-lg" : "max-w-md"} animate-[fadeUp_.35s_cubic-bezier(.2,.7,.2,1)_both] overflow-y-auto rounded-t-[2rem] ${tone} pb-[env(safe-area-inset-bottom,0px)] shadow-soft sm:rounded-[2rem]`}>
        <span className="sticky top-0 z-10 mx-auto mt-3 block h-1 w-10 rounded-full bg-line sm:hidden" />
        {children}
      </div>
    </div>
  );
}

export function CloseX({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-lg shadow-sm" aria-label={label}>
      ×
    </button>
  );
}
