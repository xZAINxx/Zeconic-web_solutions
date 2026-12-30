"use client";

import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { useScrollToPosition } from "./HomeScroll";

const visibleCards = 2;
const intervals = projects.length - visibleCards;

export function PortfolioTeaser() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollToPosition();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const travel = useMotionValue(0);
  const x = useTransform(() => -travel.get() * scrollYProgress.get());
  const [position, setPosition] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const row = track.current!;
    const measure = () =>
      travel.set(Math.max(0, row.scrollWidth - row.clientWidth));
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(row);
    const update = (progress: number) => {
      setPosition(Math.round(progress * intervals));
      setAtStart(progress < 0.002);
      setAtEnd(progress > 0.998);
    };
    update(scrollYProgress.get());
    const unsubscribe = scrollYProgress.on("change", update);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [scrollYProgress, travel]);

  function moveTo(index: number, immediate = false) {
    const region = section.current!;
    if (!travel.get() || intervals <= 0) return;
    const top = region.getBoundingClientRect().top + window.scrollY;
    scrollTo(
      top + ((region.offsetHeight - window.innerHeight) * index) / intervals,
      immediate,
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="work-heading"
      className="work-story"
    >
      <div className="work-stage">
        <div className="work-content">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <h2 id="work-heading" className="section-title">
              Selected work
            </h2>
            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center gap-2 py-2 text-base font-medium text-primary hover:underline"
            >
              View portfolio{" "}
              <span aria-hidden>
                <ArrowRight aria-hidden size={18} />
              </span>
            </Link>
          </div>
          <motion.div
            className="work-window"
            viewport={{ once: true, amount: "some" }}
            onViewportEnter={(entry) => {
              if (matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
              entry?.target.animate(
                [
                  { opacity: 0.4, transform: "translateX(22px)" },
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
                  className="group block min-w-0"
                  onFocus={(event) => {
                    if (!event.currentTarget.matches(":focus-visible")) return;
                    // A translated card can receive Tab focus while clipped.
                    const rect = event.currentTarget.getBoundingClientRect();
                    const frame =
                      track.current!.parentElement!.getBoundingClientRect();
                    if (
                      rect.left < frame.left - 1 ||
                      rect.right > frame.right + 1
                    )
                      moveTo(Math.min(i, intervals), true);
                  }}
                >
                  <ProjectPreview src={project.screenshotPath} />
                  <span className="sr-only">Opens in a new tab. </span>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-textTertiary">
                        {project.displayUrl}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                        {project.name}
                      </h3>
                    </div>
                    <span
                      aria-hidden
                      className="text-xl text-textSecondary group-hover:text-primary"
                    >
                      <ArrowUpRight aria-hidden className="inline" size={21} />
                    </span>
                  </div>
                </a>
              ))}
            </motion.div>
          </motion.div>
          <div className="work-controls">
            <span className="text-sm text-textSecondary">
              {position + 1}–{position + visibleCards} of {projects.length}
            </span>
            <div
              className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15"
              aria-hidden
            >
              <motion.div
                className="h-full origin-left bg-primary"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
            <button
              type="button"
              className="icon-control"
              aria-label="Previous projects"
              aria-disabled={atStart}
              onClick={() => !atStart && moveTo(Math.max(0, position - 1))}
            >
              <ArrowLeft aria-hidden size={18} />
            </button>
            <button
              type="button"
              className="icon-control"
              aria-label="Next projects"
              aria-disabled={atEnd}
              onClick={() =>
                !atEnd && moveTo(Math.min(intervals, position + 1))
              }
            >
              <ArrowRight aria-hidden size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
