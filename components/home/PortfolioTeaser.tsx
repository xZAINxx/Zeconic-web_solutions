"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { useScrollToPosition } from "./HomeScroll";

const featured = projects.filter((p) => p.screenshotPath && !p.isPlaceholder);
const visibleCards = 2;
const intervals = featured.length - visibleCards;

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
            <div>
              <span className="eyebrow text-textTertiary">
                <span className="text-magenta">●</span>&nbsp; Recent work
              </span>
              <h2
                id="work-heading"
                className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-tight"
              >
                Real sites for{" "}
                <span className="aurora-text">real businesses.</span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 py-2 text-sm text-textSecondary transition-colors hover:text-primary"
            >
              View portfolio <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="work-window">
            <motion.div className="work-track" ref={track} style={{ x }}>
              {featured.map((project, i) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block min-w-0 rounded-2xl"
                  aria-label={`Visit ${project.name} (opens in a new tab)`}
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
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-surface">
                    <Image
                      src={project.screenshotPath!}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-textTertiary">
                        {project.displayUrl}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold">
                        {project.name}
                      </h3>
                    </div>
                    <span
                      aria-hidden
                      className="text-xl text-textSecondary transition-colors group-hover:text-primary"
                    >
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
          <div className="work-controls">
            <span className="font-mono text-xs text-textSecondary">
              0{position + 1} – 0{position + visibleCards} / 0{featured.length}
            </span>
            <div
              className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15"
              aria-hidden
            >
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-primary to-accent"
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
              ←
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
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
