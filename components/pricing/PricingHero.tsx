import { PageHero } from "@/components/ui/PageHero";

export default function PricingHero() {
  return (
    <PageHero
      eyebrow="Pricing"
      title={
        <>
          Find the right <span className="aurora-text">project plan.</span>
        </>
      }
      blurb="Compare what’s included in each website package. We’ll confirm the scope and price after a free discovery call."
    />
  );
}
