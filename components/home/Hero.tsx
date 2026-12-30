"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "19%"]);
  const fade = useTransform(scrollYProgress, [0, 0.24, 0.88], [1, 1, 0.12]);

  return (
    <section ref={hero} className="studio-hero" aria-labelledby="hero-title">
      <SectionWrapper as="div" className="hero-layout">
        <div className="hero-copy">
          <p className="availability">
            <span aria-hidden />
            Available for new projects
          </p>
          <h1 id="hero-title">
            Websites &amp; AI
            <br />
            <span className="aurora-text">built for growth.</span>
          </h1>
          <p className="hero-description">
            We build custom websites and AI chatbots that help small businesses
            across the US turn visitors into customers.
          </p>
          <div className="hero-actions">
            <Button variant="aurora" href="/contact" size="lg">
              Start a project
              <svg
                aria-hidden
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
            </Button>
            <Button variant="secondary" href="/portfolio" size="lg">
              <svg
                aria-hidden
                width="17"
                height="17"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {[2, 12].flatMap((x) =>
                  [2, 12].map((y) => (
                    <rect
                      key={x + "-" + y}
                      x={x}
                      y={y}
                      width="6"
                      height="6"
                      rx="1.3"
                    />
                  )),
                )}
              </svg>
              See our work
            </Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden>
          <motion.div
            className="relative h-full motion-reduce:!transform-none motion-reduce:!opacity-100"
            style={{ y: drift, opacity: fade }}
          >
            <Image
              src="/zeconic-glass.webp"
              alt=""
              priority
              fill
              sizes="(min-width: 1280px) 770px, (min-width: 768px) 57vw, 100vw"
            />
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
