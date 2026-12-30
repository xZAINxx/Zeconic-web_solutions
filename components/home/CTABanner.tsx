"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export function CTABanner({ showPricing = false }: { showPricing?: boolean }) {
  return (
    <section className="page-aura relative overflow-hidden">
      <div className="hairline" />
      <SectionWrapper className="relative z-10 !py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-60px" }}
          className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6"
        >
          <span className="eyebrow text-primary">
            <span className="mr-1.5">●</span> Let&apos;s build
          </span>
          <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-textPrimary">
            Ready to <span className="aurora-text">get started?</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-textSecondary">
            Tell us what you’re planning. We’ll schedule a free 30-minute call
            to discuss your goals, timeline, and budget.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3.5">
            <Button variant="aurora" href="/contact?request=call" size="lg">
              Request a call →
            </Button>
            <Button
              variant="secondary"
              href={showPricing ? "/pricing" : "/portfolio"}
              size="lg"
            >
              {showPricing ? "Compare packages" : "See our work first"}
            </Button>
          </div>
          <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-textTertiary">
            Free · No commitment · Response within 1 business day
          </p>
        </motion.div>
      </SectionWrapper>
    </section>
  );
}
