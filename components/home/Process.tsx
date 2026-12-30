"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ProcessScene } from "./ProcessScene";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const steps = [
  {
    title: "Discovery",
    blurb:
      "On a free 30-minute call, we identify who visits your site and what they need to do there.",
    duration: "Day 1",
  },
  {
    title: "Design",
    blurb:
      "You review the page layout, type and images. We revise the design before we start coding.",
    duration: "Days 2–4",
  },
  {
    title: "Build",
    blurb:
      "We build the site and share a preview so you can review it on your phone and desktop.",
    duration: "Days 5–10",
  },
  {
    title: "Launch",
    blurb:
      "We publish your site, walk you through the handoff, and help with any final adjustments.",
    duration: "Days 11–12",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);
  const day = useTransform(
    scrollYProgress,
    [0, 1 / 6, 1 / 3, 1 / 2, 2 / 3, 5 / 6, 1],
    [1, 1.5, 3, 4.5, 8, 10.5, 12],
  );
  const dayLabel = useTransform(day, (value) => String(Math.round(value)));
  const fill = useTransform(day, (value) => value / 12);

  useEffect(() => {
    function sync(value: number) {
      setActive(Math.round(value * (steps.length - 1)));
    }
    sync(scrollYProgress.get());
    return scrollYProgress.on("change", sync);
  }, [scrollYProgress]);

  return (
    <SectionWrapper className="!pb-12" aria-labelledby="process-title">
      <h2 id="process-title" className="section-title">
        From wireframe to launch
      </h2>
      <p className="mt-4 max-w-2xl text-textSecondary">
        Follow a sample 12-day build using the Atif Solutions website. Larger
        projects take longer.
      </p>
      <div className="process-story" ref={ref}>
        <div className="process-visual" aria-hidden>
          <ProcessScene progress={scrollYProgress} />
          <div className="process-meter">
            <span>
              Day <motion.span>{dayLabel}</motion.span> / 12
            </span>
            <div className="h-0.5 flex-1 rounded-full bg-white/15">
              <motion.div
                className="h-full origin-left bg-primary"
                style={{ scaleX: fill }}
              />
            </div>
            <span className="text-textPrimary">{steps[active].title}</span>
          </div>
        </div>
        <ol className="process-steps">
          {steps.map((step, i) => (
            <li
              className="process-step"
              key={step.title}
              data-current={active === i}
            >
              <div>
                <p className="text-sm text-textSecondary">{step.duration}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-textSecondary md:text-lg">
                  {step.blurb}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
