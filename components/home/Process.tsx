"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ProcessScene } from "./ProcessScene";
import { useScrollToPosition } from "./HomeScroll";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const steps = [
  {
    title: "Discovery",
    heading: "Map the first visit.",
    blurb:
      "We sketch the route a visitor takes from the homepage to an inquiry. For a software studio, that means making past work as easy to find as the contact form.",
    duration: "Day 1",
  },
  {
    title: "Design",
    heading: "See the layout.",
    blurb:
      "Review the page on a phone and a desktop. This is where we choose the type, arrange the work samples and settle on the call to action.",
    duration: "Days 2–4",
  },
  {
    title: "Build",
    heading: "Try the real site.",
    blurb:
      "We turn the layout into React and Next.js pages. You get a working link to check the menu, open projects and test a sample inquiry.",
    duration: "Days 5–10",
  },
  {
    title: "Launch",
    heading: "Go live.",
    blurb:
      "We connect the domain, test the live forms and walk you through the site. If you chose an editor, you’ll learn to update your own text and images.",
    duration: "Days 11–12",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const seek = useScrollToPosition();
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

  function moveTo(index: number) {
    const element = ref.current!;
    seek(
      window.scrollY +
        element.getBoundingClientRect().top +
        ((element.offsetHeight - window.innerHeight) * index) /
          (steps.length - 1),
    );
  }

  return (
    <SectionWrapper className="process-section" aria-labelledby="process-title">
      <div className="process-title">
        <h2 id="process-title" className="section-title">
          From sketch to launch
        </h2>
        <p>
          See a sample 12-day build using the Atif Solutions website. We set the
          actual timeline with you once we know the scope.
        </p>
      </div>
      <div className="process-story" ref={ref}>
        <div className="process-visual">
          <ProcessScene progress={scrollYProgress} />
          <div className="process-meter" aria-hidden>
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
          <div
            className="process-selector"
            role="group"
            aria-label="Jump to a project stage"
          >
            {steps.map((step, i) => (
              <button
                key={step.title}
                type="button"
                onClick={() => moveTo(i)}
                aria-pressed={active === i}
              >
                {active === i && (
                  <motion.span
                    layoutId="process-view"
                    className="nav-selection"
                    transition={{ duration: 0.22, ease: [0.2, 0.75, 0.25, 1] }}
                  />
                )}
                <span className="relative">{step.title}</span>
              </button>
            ))}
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
                <p className="step-time">
                  {step.duration} <span aria-hidden>·</span> {step.title}
                </p>
                <h3>{step.heading}</h3>
                <p className="step-description">{step.blurb}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
