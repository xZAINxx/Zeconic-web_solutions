import { PageHero } from "@/components/ui/PageHero";

export default function AboutHero() {
  return (
    <PageHero
      eyebrow="About"
      title={
        <>
          Meet <span className="aurora-text">Zeconic Web Solutions.</span>
        </>
      }
      blurb="We’re the web and AI team at Zeconic LLC. We work with small businesses across the US."
    />
  );
}
