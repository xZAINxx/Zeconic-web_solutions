"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export function ProjectPreview({
  src,
  sizes,
  priority = false,
  alt = "",
  mobile = false,
}: {
  src: string;
  sizes?: string;
  priority?: boolean;
  alt?: string;
  mobile?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  return (
    <div className={"project-image " + (mobile ? "is-mobile" : "is-desktop")}>
      {status === "failed" ? (
        <span role="status">Preview unavailable. Open the live site.</span>
      ) : (
        <>
          {status === "loading" && <span aria-hidden>Loading preview…</span>}
          <Image
            src={src}
            priority={priority}
            sizes={sizes}
            quality={86}
            unoptimized={!sizes}
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("failed")}
            alt={alt}
            width={mobile ? 683 : 1440}
            height={mobile ? 1477 : 900}
          />
        </>
      )}
    </div>
  );
}

export function ProjectPair({ project }: { project: Project }) {
  return (
    <div className="project-pair" data-site={project.id}>
      <div className="pair-desktop">
        <ProjectPreview
          src={project.screenshotPath}
          sizes="(max-width: 767px) 68vw, (max-width: 1396px) 42vw, 552px"
          alt={project.name + " desktop homepage"}
        />
      </div>
      <div className="pair-phone">
        <ProjectPreview
          src={project.mobilePath}
          sizes="(max-width: 767px) 20vw, (max-width: 1396px) 12vw, 160px"
          mobile
          alt={project.name + " mobile homepage"}
        />
      </div>
    </div>
  );
}
