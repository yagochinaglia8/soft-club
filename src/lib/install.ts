import { useEffect, useState } from "react";

/** Captures Android/Chrome's install prompt so a button can open it later. */
type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferred: BIPEvent | null = null;
const listeners = new Set<() => void>();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as BIPEvent;
    listeners.forEach((l) => l());
  });
}

export const isIOS = () => typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);
export const isStandalone = () =>
  typeof window !== "undefined" &&
  (window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);

export function useInstall() {
  const [canPrompt, setCanPrompt] = useState(!!deferred);
  useEffect(() => {
    const l = () => setCanPrompt(!!deferred);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  const prompt = async () => {
    if (!deferred) return false;
    await deferred.prompt();
    deferred = null;
    setCanPrompt(false);
    return true;
  };
  return { canPrompt, prompt, ios: isIOS(), installed: isStandalone() };
}
