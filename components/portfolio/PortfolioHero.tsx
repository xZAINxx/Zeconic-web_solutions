import { PageHero } from "@/components/ui/PageHero";

export default function PortfolioHero() {
  return (
    <PageHero
      eyebrow="Portfolio"
      title={
        <>
          Selected <span className="aurora-text">client work.</span>
        </>
      }
      blurb="Explore the websites we’ve built for service businesses, contractors, and brands."
    />
  );
}
