"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

export function ProcessScene({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const preview = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const image = preview.current!;
    const enabled = matchMedia(
      "(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference), " +
        "(min-width: 360px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)",
    );
    let model: ReturnType<typeof import("../3d/siteModel").createSiteModel> =
      null;
    let near = false;
    let generation = 0;
    let loading = false;

    function reset() {
      generation++;
      loading = false;
      canvas.style.opacity = "0";
      image.style.opacity = "1";
      model?.dispose();
      model = null;
    }
    async function update() {
      if (!enabled.matches) {
        reset();
        return;
      }
      if (!near || model || loading) return;
      loading = true;
      const version = generation;
      try {
        const [{ createSiteModel }] = await Promise.all([
          import("../3d/siteModel"),
          image.decode(),
        ]);
        if (version !== generation) return;
        model = createSiteModel(canvas, image);
        if (!model) return;
        model.render(progress.get());
        canvas.style.opacity = "1";
        image.style.opacity = "0";
      } catch {
        // Keep the real site preview if the chunk, texture or WebGL is unavailable.
        if (version === generation) reset();
      } finally {
        if (version === generation) loading = false;
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) model?.render(progress.get());
        void update();
      },
      { rootMargin: "500px" },
    );
    observer.observe(canvas);
    const unsubscribe = progress.on("change", (value) => {
      if (near) model?.render(value);
    });
    enabled.addEventListener("change", update);
    canvas.addEventListener("webglcontextlost", reset);
    canvas.addEventListener("webglcontextrestored", update);
    return () => {
      observer.disconnect();
      unsubscribe();
      enabled.removeEventListener("change", update);
      canvas.removeEventListener("webglcontextlost", reset);
      canvas.removeEventListener("webglcontextrestored", update);
      reset();
    };
  }, [progress]);

  return (
    <div aria-hidden className="process-scene">
      <Image
        ref={preview}
        width={1120}
        height={621}
        sizes="(max-width: 899px) 90vw, 550px"
        src="/screenshots/atifsolutions.png"
        alt=""
        className="rounded-xl"
      />
      <canvas ref={ref} />
    </div>
  );
}
