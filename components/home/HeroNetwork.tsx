"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createNetwork } from "./drawNetwork";

export function HeroNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const toggle = useRef<() => void>();

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const copy = hero.querySelector<HTMLElement>(".hero-copy")!;
    const network = createNetwork(canvas, copy);
    if (!network) return;
    const mesh = network;
    setReady(true);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      elapsed = 0,
      visible = false,
      stopped = false;
    toggle.current = () => {
      stopped = !stopped;
      setPaused(stopped);
      sync();
    };
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      if (last) elapsed += Math.min(now - last, 80) / 1000;
      last = now;
      mesh.paint(elapsed);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !stopped && !reduced.matches && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || stopped || reduced.matches) return;
      mesh.aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      mesh.aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    function reset() {
      mesh.aim.x = mesh.aim.y = 0;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    const size = new ResizeObserver(() => {
      mesh.resize();
      mesh.paint(elapsed);
    });
    size.observe(hero);
    size.observe(copy);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {ready && (
        <button
          className="network-control motion-reduce:hidden"
          type="button"
          aria-label={
            paused ? "Play background animation" : "Pause background animation"
          }
          title={paused ? "Play animation" : "Pause animation"}
          onClick={() => toggle.current?.()}
        >
          {paused ? (
            <Play size={17} aria-hidden />
          ) : (
            <Pause size={17} aria-hidden />
          )}
        </button>
      )}
    </>
  );
}
