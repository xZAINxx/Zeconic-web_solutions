import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

export function CTABanner({ showPricing = true }: { showPricing?: boolean }) {
  return (
    <SectionWrapper className="flex flex-wrap items-center justify-between gap-8 border-t border-border">
      <div>
        <h2 className="section-title">Talk through your project</h2>
        <p className="mt-4 max-w-lg leading-relaxed text-textSecondary">
          Tell us what you need. We’ll discuss scope, timing and budget on a
          free 30-minute call.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 max-sm:[&>a]:px-3 max-[375px]:[&>a]:w-full">
        <Button href="/contact?request=call">
          Request a call <ArrowRight aria-hidden size={18} />
        </Button>
        <Button
          variant="secondary"
          href={showPricing ? "/pricing" : "/portfolio"}
        >
          {showPricing ? "Compare packages" : "See our work"}
        </Button>
      </div>
    </SectionWrapper>
  );
}
