"use client";

import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectPair } from "@/components/portfolio/ProjectPreview";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { useScrollToPosition } from "./HomeScroll";

const intervals = projects.length - 1;

// Keep each composition fully on screen for a short stretch of the scrub.
// The remaining distance drives a reversible, continuous change between jobs.
function slide(progress: number) {
  const p = progress * intervals;
  return Math.floor(p) + Math.min(1, Math.max(0, ((p % 1) - 0.18) / 0.64));
}

function ProjectCaption({
  project,
  interactive = false,
}: {
  project: Project;
  interactive?: boolean;
}) {
  return (
    <div className="work-copy">
      <p className="work-industry">{project.industry}</p>
      <h3>{project.name}</h3>
      <p className="work-description">{project.description}</p>
      {interactive ? (
        <Link href={"/portfolio#" + project.id} className="text-link">
          Explore project <ArrowRight aria-hidden size={19} />
        </Link>
      ) : (
        <span className="text-link">
          {project.displayUrl} <ArrowUpRight aria-hidden size={19} />
          <span className="sr-only">Opens in a new tab</span>
        </span>
      )}
    </div>
  );
}

export function PortfolioTeaser() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollToPosition();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const travel = useMotionValue(0);
  const x = useTransform(
    () => (-travel.get() * slide(scrollYProgress.get())) / intervals,
  );
  const [position, setPosition] = useState(0);
  const [canPin, setCanPin] = useState(false);

  useEffect(() => {
    const row = track.current!;
    const frame = row.parentElement!;
    const stage = frame.closest(".work-stage")!;
    const sectionNode = section.current!;
    const watch = () => {
      const offset =
        getComputedStyle(stage).position === "sticky"
          ? Math.max(0, row.scrollWidth - row.clientWidth)
          : 0;
      travel.set(offset);
      setCanPin(offset > 0);
      if (offset) frame.scrollLeft = 0;
      update();
    };
    const update = () => {
      const t = travel.get()
        ? slide(scrollYProgress.get())
        : frame.scrollLeft /
          (row.children[1].getBoundingClientRect().left -
            row.children[0].getBoundingClientRect().left || 1);
      setPosition(Math.min(intervals, Math.max(0, Math.round(t))));
    };
    const observer = new ResizeObserver(watch);
    observer.observe(row);
    observer.observe(sectionNode);
    watch();
    frame.addEventListener("scroll", update, { passive: true });
    const unsubscribe = scrollYProgress.on("change", update);
    return () => {
      observer.disconnect();
      frame.removeEventListener("scroll", update);
      unsubscribe();
    };
  }, [scrollYProgress, travel]);

  function moveTo(index: number, immediate = false) {
    const region = section.current!;
    const row = track.current!;
    if (!travel.get()) {
      const frame = row.parentElement!;
      frame.scrollTo({
        left:
          row.children[index].getBoundingClientRect().left -
          row.getBoundingClientRect().left,
        behavior: immediate ? "instant" : "smooth",
      });
      return;
    }
    const top = region.getBoundingClientRect().top + window.scrollY;
    scrollTo(
      top + ((region.offsetHeight - window.innerHeight) * index) / intervals,
      immediate,
    );
  }

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-heading"
      className="work-story"
    >
      <div className="work-stage">
        <div className="work-content">
          <div className="work-heading">
            <h2 id="work-heading" className="section-title">
              Selected work
            </h2>
            <Link href="/portfolio" className="text-link">
              View portfolio <ArrowRight aria-hidden size={18} />
            </Link>
          </div>
          <div className="work-display">
            <motion.div
              className="work-window"
              viewport={{ once: true, amount: 0.18 }}
              onViewportEnter={(entry) => {
                if (matchMedia("(prefers-reduced-motion: reduce)").matches)
                  return;
                entry?.target.animate(
                  [
                    { opacity: 0.55, transform: "translateX(16px)" },
                    { opacity: 1, transform: "none" },
                  ],
                  { duration: 240, easing: "cubic-bezier(.2,.75,.25,1)" },
                );
              }}
            >
              <motion.div className="work-track" ref={track} style={{ x }}>
                {projects.map((project, i) => (
                  <a
                    key={project.id}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-item"
                    onFocus={(event) => {
                      if (!event.currentTarget.matches(":focus-visible"))
                        return;
                      const rect = event.currentTarget.getBoundingClientRect();
                      const frame =
                        track.current!.parentElement!.getBoundingClientRect();
                      if (
                        rect.left < frame.left - 1 ||
                        rect.right > frame.right + 1
                      )
                        moveTo(i, true);
                    }}
                    onKeyDown={(event) => {
                      if (
                        event.key !== "ArrowRight" &&
                        event.key !== "ArrowLeft"
                      )
                        return;
                      event.preventDefault();
                      const to = Math.min(
                        intervals,
                        Math.max(0, i + (event.key === "ArrowRight" ? 1 : -1)),
                      );
                      (track.current?.children[to] as HTMLElement)?.focus({
                        preventScroll: true,
                      });
                    }}
                  >
                    <ProjectPair project={project} />
                    <span className="project-open">
                      Visit {project.displayUrl}{" "}
                      <ArrowUpRight aria-hidden size={18} />
                      <span className="sr-only">Opens in a new tab</span>
                    </span>
                    <ProjectCaption project={project} />
                  </a>
                ))}
              </motion.div>
            </motion.div>
            <div className="live-caption" aria-live="polite" aria-atomic="true">
              <ProjectCaption
                key={position}
                project={projects[position]}
                interactive
              />
            </div>
          </div>
          <div className="work-controls">
            <div
              className="work-direct"
              aria-label="Choose a project"
              role="group"
            >
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={"Show " + p.name}
                  aria-pressed={i === position}
                  onClick={() => moveTo(i)}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <span className="work-position">
              {position + 1} of {projects.length}
            </span>
            <div className="work-progress" aria-hidden>
              <motion.div
                style={
                  canPin
                    ? { scaleX: scrollYProgress }
                    : { scaleX: (position + 1) / projects.length }
                }
              />
            </div>
            <button
              type="button"
              className="icon-control"
              aria-label="Previous projects"
              aria-disabled={position === 0}
              onClick={() => position > 0 && moveTo(position - 1)}
            >
              <ArrowLeft aria-hidden size={20} />
            </button>
            <button
              type="button"
              className="icon-control"
              aria-label="Next projects"
              aria-disabled={position === intervals}
              onClick={() => position < intervals && moveTo(position + 1)}
            >
              <ArrowRight aria-hidden size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
