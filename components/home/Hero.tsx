"use client";

import { ArrowRight, LayoutGrid } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HeroNetwork } from "./HeroNetwork";
import { Sculpture } from "./Sculpture";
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
      <HeroNetwork />
      <SectionWrapper as="div" className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">
            Websites and
            <br />
            AI chatbots.
          </h1>
          <p className="hero-description">
            We build sites for small businesses across the US. Show customers
            your work, answer their questions and let them request a quote.
          </p>
          <div className="hero-actions">
            <Button variant="primary" href="/contact" size="lg">
              Start a project
              <ArrowRight size={18} aria-hidden />
            </Button>
            <Button variant="secondary" href="/portfolio" size="lg">
              <LayoutGrid size={18} aria-hidden />
              See our work
            </Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden>
          <motion.div
            className="relative h-full motion-reduce:!transform-none motion-reduce:!opacity-100"
            style={{ y: drift, opacity: fade }}
          >
            <Sculpture />
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
