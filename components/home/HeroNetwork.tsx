"use client";

import { Pause, Play } from "lucide-react";
import type { MotionValue } from "framer-motion";
import { type RefObject, useEffect, useRef, useState } from "react";
import type { createBrandModel } from "@/components/3d/brandModel";
import { createNetwork } from "./drawNetwork";

interface Props {
  model: RefObject<HTMLCanvasElement | null>;
  progress: MotionValue<number>;
  paused: boolean;
  onPause: (paused: boolean) => void;
}

export function HeroNetwork({ model, progress, paused, onPause }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const playback = useRef<((pause: boolean) => void) | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const mark = model.current!;
    const hero = canvas.parentElement!;
    const copy = hero.querySelector<HTMLElement>(".hero-copy")!;
    const mesh = createNetwork(canvas, copy);
    let sculpture: ReturnType<typeof createBrandModel> = null;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      elapsed = 0,
      visible = false,
      stopped = false,
      disposed = false,
      requested = false;
    playback.current = (pause) => {
      stopped = pause;
      sync();
    };
    function paint() {
      const scroll = reduced.matches ? 0 : progress.get();
      mesh?.paint(elapsed, scroll);
      if (sculpture && !reduced.matches) {
        sculpture.render(
          elapsed,
          mesh?.pointer.x || 0,
          mesh?.pointer.y || 0,
          scroll,
        );
        mark.dataset.ready = "true";
      }
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      if (last) elapsed += Math.min(now - last, 80) / 1000;
      last = now;
      paint();
    }
    async function enhance() {
      requested = true;
      try {
        const { createBrandModel } = await import("@/components/3d/brandModel");
        if (disposed) return;
        if (reduced.matches || stopped || !visible) {
          requested = false;
          return;
        }
        sculpture = createBrandModel(mark);
      } catch {
        // Keep the server-rendered first frame on unsupported GPUs or chunk loss.
      }
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduced.matches) {
        delete mark.dataset.ready;
        mesh?.paint(0, 0);
      } else if (visible && !stopped && !document.hidden) {
        if (!requested) void enhance();
        frame = requestAnimationFrame(tick);
      }
    }
    function move(e: PointerEvent) {
      if (!mesh || e.pointerType !== "mouse" || stopped || reduced.matches)
        return;
      mesh.aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      mesh.aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    function reset() {
      if (mesh) mesh.aim.x = mesh.aim.y = 0;
    }
    function onLoss() {
      delete mark.dataset.ready;
      sculpture?.dispose();
      sculpture = null;
    }
    function onRestore() {
      requested = false;
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) setReady(true);
      sync();
    });
    observer.observe(hero);
    const size = new ResizeObserver(() => {
      mesh?.resize();
      sculpture?.resize();
      paint();
    });
    size.observe(hero);
    size.observe(copy);
    size.observe(mark);
    mark.addEventListener("webglcontextlost", onLoss);
    mark.addEventListener("webglcontextrestored", onRestore);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      mark.removeEventListener("webglcontextlost", onLoss);
      mark.removeEventListener("webglcontextrestored", onRestore);
      onLoss();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [model, progress]);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />
      {ready && (
        <button
          className="network-control motion-reduce:hidden"
          type="button"
          aria-label={
            paused ? "Play background animation" : "Pause background animation"
          }
          title={paused ? "Play animation" : "Pause animation"}
          onClick={() => {
            playback.current?.(!paused);
            onPause(!paused);
          }}
        >
          {paused ? (
            <Play size={16} aria-hidden />
          ) : (
            <Pause size={16} aria-hidden />
          )}
        </button>
      )}
    </>
  );
}
