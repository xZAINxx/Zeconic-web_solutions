"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ProcessScene } from "./ProcessScene";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const steps = [
  {
    number: "01",
    title: "Discovery",
    blurb:
      "We talk through your business, your audience, and what success looks like. Free 30-minute call, zero pressure.",
    duration: "Day 1",
  },
  {
    number: "02",
    title: "Design",
    blurb:
      "We show you the layout, typography, and imagery before we start development. Your feedback shapes the design.",
    duration: "Days 2–4",
  },
  {
    number: "03",
    title: "Build",
    blurb:
      "We build the site and share a preview so you can review it on your phone and desktop.",
    duration: "Days 5–10",
  },
  {
    number: "04",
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
  const dayLabel = useTransform(day, (value) =>
    String(Math.round(value)).padStart(2, "0"),
  );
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
      <span className="eyebrow text-textTertiary">
        <span className="text-accent">●</span>&nbsp; How we work
      </span>
      <h2
        id="process-title"
        className="mt-3 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight"
      >
        From call to launch in{" "}
        <span className="aurora-text">about two weeks.</span>
      </h2>
      <p className="mt-4 max-w-2xl text-textSecondary">
        Here’s a sample timeline for a small website. Larger projects take
        longer.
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
                className="h-full origin-left bg-gradient-to-r from-primary to-accent"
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
              key={step.number}
              data-current={active === i}
            >
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, ease: "easeOut" }}
              >
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  {step.number} &nbsp; / &nbsp; {step.duration}
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-textSecondary md:text-lg">
                  {step.blurb}
                </p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
