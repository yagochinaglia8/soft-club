import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from "react";

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Fades and counters are gentle, so they run for everyone (only parallax respects reduced motion). */
const noFades = () => typeof window === "undefined";

/** Fades + lifts its children in when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  style,
  from = "up",
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** "up" rises into place (default), "down" drops into place from above */
  from?: "up" | "down";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || noFades() || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${from === "down" ? "reveal-down" : ""} ${shown ? "reveal-in" : ""} ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Counts a number up from 0 once it scrolls into view. */
export function CountUp({ to, duration = 1400, className = "" }: { to: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setValue(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}

/**
 * Parallax without re-rendering React: moves the element with a CSS transform on scroll (rAF-throttled).
 * Disabled for reduced motion.
 */
export function useParallaxRef<T extends HTMLElement>(speed = 0.08) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (prefersReduced()) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (ref.current) ref.current.style.transform = `translate3d(0, ${window.scrollY * speed}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);
  return ref;
}

/**
 * Scroll progress (0 → 1) of an element through the viewport, written to a CSS variable (--p)
 * and passed to a callback, without React re-renders.
 */
export function useScrollProgress<T extends HTMLElement>(onProgress?: (p: number) => void, start = 0.85, end = 0.35) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top reaches `start` of the viewport, 1 when the bottom reaches `end`
      const total = r.height + vh * (start - end);
      const p = Math.min(1, Math.max(0, (vh * start - r.top) / total));
      el.style.setProperty("--p", p.toFixed(3));
      cb.current?.(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [start, end]);
  return ref;
}
