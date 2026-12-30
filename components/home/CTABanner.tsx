"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";

export function CTABanner({ showPricing = true }: { showPricing?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "9%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [25, 8]);
  return (
    <section ref={section} className="closing-call">
      <div className="closing-layout">
        <div>
          <h2>Talk through your project.</h2>
          <p>
            Bring an idea, a rough brief or a site you want to change. We’ll
            spend 30 minutes on a free call to map out the next step.
          </p>
          <div className="closing-actions">
            <Button href="/contact?request=call" size="lg">
              Request a call <ArrowUpRight aria-hidden size={18} />
            </Button>
            <Button
              variant="secondary"
              href={showPricing ? "/pricing" : "/portfolio"}
              size="lg"
            >
              {showPricing ? "Compare packages" : "See our work"}
            </Button>
          </div>
        </div>
        <motion.div
          aria-hidden
          className="closing-art motion-reduce:!transform-none"
          style={{ y, rotate }}
        >
          <Image
            src="/zeconic-detail.webp"
            alt=""
            width={1400}
            height={1400}
            unoptimized
          />
        </motion.div>
      </div>
    </section>
  );
}
