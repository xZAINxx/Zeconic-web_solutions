"use client";

import { ArrowUpRight, ArrowDown, PanelsTopLeft } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { HeroNetwork } from "./HeroNetwork";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const model = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.5, 0.95], [1, 1, 0]);

  return (
    <section ref={hero} className="studio-hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">
            Websites that
            <br />
            bring in work.
          </h1>
          <p className="hero-description">
            We build websites and AI chatbots for small businesses. Show your
            work, answer questions and turn visits into quote requests.
          </p>
          <div className="hero-actions">
            <Button href="/contact" size="lg">
              Start a project <ArrowUpRight size={19} aria-hidden />
            </Button>
            <Button variant="secondary" href="/portfolio" size="lg">
              <PanelsTopLeft size={18} aria-hidden /> See our work
            </Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden>
          <motion.div
            className="relative h-full motion-reduce:!transform-none motion-reduce:!opacity-100"
            style={paused ? { y: 0, opacity: 1 } : { y: drift, opacity: fade }}
          >
            <canvas className="brand-model" ref={model} />
            <Image
              src="/zeconic-mark.webp"
              alt=""
              fill
              priority
              quality={85}
              sizes="(max-width: 442px) 95vw, (max-width: 767px) 420px, (max-width: 1396px) 46vw, 645px"
            />
          </motion.div>
        </div>
        <a className="hero-skip" href="#work">
          <ArrowDown size={16} aria-hidden /> Scroll to explore
        </a>
      </div>
      <HeroNetwork
        model={model}
        progress={scrollYProgress}
        paused={paused}
        onPause={setPaused}
      />
    </section>
  );
}
