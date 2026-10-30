import type { ReactNode } from "react";

/** Soft italic serif accent used for one phrase per heading. */
export function Accent({ children, gradient = false }: { children: ReactNode; gradient?: boolean }) {
  return (
    <span
      className={`font-display font-light italic tracking-normal ${
        gradient ? "bg-gradient-to-r from-lilac via-rose to-[#EFA98A] bg-clip-text pr-2 text-transparent" : ""
      }`}
    >
      {children}
    </span>
  );
}
