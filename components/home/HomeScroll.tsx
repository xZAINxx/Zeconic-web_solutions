"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef } from "react";

// Keep touch gestures, keyboard scrolling and history restoration native.
const Scroller = createContext<React.RefObject<Lenis | null> | null>(null);

export function HomeScroll({ children }: { children: React.ReactNode }) {
  const engine = useRef<Lenis | null>(null);
  useEffect(() => {
    const wheel = window.matchMedia(
      "(min-width: 960px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    function update() {
      engine.current?.destroy();
      engine.current = wheel.matches
        ? new Lenis({
            autoRaf: true,
            lerp: 0.16,
            stopInertiaOnNavigate: true,
            anchors: true,
            prevent: (node) =>
              node.id === "mobile-nav" || node.tagName === "TEXTAREA",
          })
        : null;
    }
    update();
    wheel.addEventListener("change", update);
    return () => {
      wheel.removeEventListener("change", update);
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);
  return <Scroller.Provider value={engine}>{children}</Scroller.Provider>;
}

export function useScrollToPosition() {
  const engine = useContext(Scroller);
  return (top: number, immediate = false) => {
    if (engine?.current) {
      engine.current.scrollTo(top, { immediate });
    } else {
      window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
    }
  };
}
