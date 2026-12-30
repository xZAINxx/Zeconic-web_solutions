"use client";

import Image from "next/image";
import { useState } from "react";

export function ProjectPreview({
  src,
  priority = false,
}: {
  src: string;
  priority?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden bg-surface">
      {status === "failed" ? (
        <span className="p-6 text-center text-sm text-textSecondary">
          Preview unavailable. Open the live site.
        </span>
      ) : (
        <>
          {status === "loading" && (
            <span aria-hidden className="text-sm text-textSecondary">
              Loading preview…
            </span>
          )}
          <Image
            src={src}
            priority={priority}
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("failed")}
            alt=""
            fill
            sizes="(min-width:1280px) 680px, (min-width:768px) 48vw, 100vw"
            className="object-cover object-top transition-transform duration-200 motion-safe:group-hover:scale-[1.015]"
          />
        </>
      )}
    </div>
  );
}
