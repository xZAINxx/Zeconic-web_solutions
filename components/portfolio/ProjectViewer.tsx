"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Maximize2,
  Monitor,
  Smartphone,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { ProjectPreview } from "./ProjectPreview";

function DeviceChoices({
  phone,
  select,
}: {
  phone: boolean;
  select: (phone: boolean) => void;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <>
      {[false, true].map((mobile) => {
        const Icon = mobile ? Smartphone : Monitor;
        const name = mobile ? "Mobile" : "Desktop";
        return (
          <button
            key={name}
            type="button"
            aria-pressed={phone === mobile}
            aria-label={name}
            title={name}
            onClick={() => select(mobile)}
          >
            {phone === mobile && (
              <motion.span
                aria-hidden
                layoutId={reduce ? undefined : "display-" + id}
                className="nav-selection"
                transition={{ duration: 0.2, ease: [0.2, 0.75, 0.25, 1] }}
              />
            )}
            <Icon size={17} aria-hidden /> <span>{name}</span>
          </button>
        );
      })}
    </>
  );
}

export function ProjectViewer({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const [phone, setPhone] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState(false);
  const src = phone ? project.mobilePath : project.screenshotPath;
  const alt = project.name + " homepage on " + (phone ? "mobile" : "desktop");
  const zoomLabel = zoom ? "Fit preview to window" : "Zoom in";
  const resetView = (enlarge = false) => {
    viewport.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setZoom(enlarge);
  };

  return (
    <div className="preview-stage" data-site={project.id}>
      <div className="preview-screen" data-phone={phone} key={src}>
        <ProjectPreview
          src={src}
          sizes={
            phone
              ? "(max-width: 640px) 31vw, 226px"
              : "(max-width: 959px) 82vw, (max-width: 1396px) 57vw, 790px"
          }
          mobile={phone}
          priority={priority}
          alt={alt}
        />
      </div>
      <div
        className="preview-tools"
        role="group"
        aria-label={"Preview " + project.name}
      >
        <DeviceChoices phone={phone} select={setPhone} />
        <span className="toolbar-divider" aria-hidden />
        <button
          type="button"
          aria-label={"Enlarge " + project.name + " preview"}
          aria-haspopup="dialog"
          title="Enlarge preview"
          onClick={(event) => {
            // WebKit leaves clicked buttons unfocused. Give the native dialog
            // the right return target for Escape and the close button.
            event.currentTarget.focus({ preventScroll: true });
            setExpanded(true);
            modal.current?.showModal();
          }}
        >
          <Maximize2 size={17} aria-hidden />
        </button>
      </div>
      <dialog
        ref={modal}
        data-lenis-prevent=""
        className="preview-dialog"
        aria-label={project.name + " preview"}
        onClose={() => {
          setExpanded(false);
          resetView();
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            event.target === viewport.current
          )
            modal.current?.close();
        }}
      >
        <div className="dialog-tools">
          <a
            className="text-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="domain-name">{project.displayUrl}</span>
            <span className="visit-label">Visit</span>
            <ArrowUpRight size={17} aria-hidden />
            <span className="sr-only">Opens in a new tab</span>
          </a>
          {expanded && (
            <div className="preview-tools" role="group" aria-label="Layout">
              <DeviceChoices
                phone={phone}
                select={(mobile) => {
                  setPhone(mobile);
                  resetView();
                }}
              />
            </div>
          )}
          <div className="dialog-actions">
            <button
              className="icon-control"
              type="button"
              aria-label={zoomLabel}
              title={zoomLabel}
              onClick={() => resetView(!zoom)}
            >
              {zoom ? (
                <ZoomOut size={19} aria-hidden />
              ) : (
                <ZoomIn size={19} aria-hidden />
              )}
            </button>
            <button
              className="icon-control"
              type="button"
              aria-label="Close preview"
              onClick={() => modal.current?.close()}
            >
              <X size={20} aria-hidden />
            </button>
          </div>
        </div>
        <div
          className="dialog-viewport"
          ref={viewport}
          data-zoom={zoom}
          role="region"
          aria-label={alt}
          tabIndex={zoom ? 0 : -1}
        >
          {expanded && (
            <ProjectPreview key={src} src={src} alt={alt} mobile={phone} />
          )}
        </div>
      </dialog>
    </div>
  );
}
