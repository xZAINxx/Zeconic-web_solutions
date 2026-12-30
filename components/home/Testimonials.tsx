"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { testimonials } from "@/lib/testimonials";

const accentText = {
  primary: "text-primary",
  accent: "text-accent",
  magenta: "text-magenta",
} as const;

function Stars() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-amber"
          aria-hidden
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const t = testimonials[index];

  return (
    <section className="relative overflow-hidden border-t border-white/[0.05]">
      {/* Aurora glow accent */}
      <div
        className="pointer-events-none absolute inset-0 mix-blend-screen opacity-50"
        aria-hidden
      >
        <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-magenta/25 blur-3xl" />
      </div>

      <SectionWrapper className="relative">
        <div className="mb-14 flex flex-col items-start gap-3">
          <span className="eyebrow text-textTertiary">
            <span className="text-magenta">●</span>&nbsp; What clients say
          </span>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-textPrimary">
            Don&apos;t take{" "}
            <span className="aurora-text">our word for it.</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div
            aria-live="polite"
            aria-atomic="true"
            className="glass overflow-hidden rounded-3xl"
          >
            <div key={t.id} className="page-enter p-6 md:p-10">
              <div className="flex items-center justify-between gap-4">
                <Stars />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-textTertiary">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>

              <blockquote className="mt-7">
                <p className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium leading-[1.4] tracking-tight text-textPrimary">
                  <span className={`mr-1 ${accentText[t.accent]}`}>“</span>
                  {t.quote}
                  <span className={`ml-1 ${accentText[t.accent]}`}>”</span>
                </p>
              </blockquote>

              <div className="mt-8 flex items-center gap-4 border-t border-white/[0.06] pt-6">
                {/* Initial avatar */}
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/[0.10] font-display text-lg font-semibold text-textPrimary"
                  style={{
                    background:
                      t.accent === "primary"
                        ? "linear-gradient(135deg, rgba(0,229,255,0.25), rgba(0,229,255,0.05))"
                        : t.accent === "accent"
                          ? "linear-gradient(135deg, rgba(123,97,255,0.25), rgba(123,97,255,0.05))"
                          : "linear-gradient(135deg, rgba(255,79,216,0.25), rgba(255,79,216,0.05))",
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <div className="font-display text-[15px] font-semibold text-textPrimary">
                    {t.name}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-textTertiary">
                    {t.role} · {t.business}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-2">
            <div className="flex" role="group" aria-label="Select testimonial">
              {testimonials.map((review, i) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group flex h-11 w-7 items-center px-0.5 sm:w-11"
                  aria-label={`Testimonial ${i + 1}`}
                  aria-pressed={i === index}
                >
                  <span className="h-1.5 w-full rounded-full bg-white/30 transition-colors group-hover:bg-white/60 group-aria-pressed:bg-primary" />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                className="icon-control"
                aria-label="Previous testimonial"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                className="icon-control"
                aria-label="Next testimonial"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
