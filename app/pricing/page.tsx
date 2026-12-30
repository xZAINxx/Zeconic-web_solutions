import { CTABanner } from "@/components/home/CTABanner";
import PricingFAQ from "@/components/pricing/PricingFAQ";
import PricingHero from "@/components/pricing/PricingHero";
import PricingTiers from "@/components/pricing/PricingTiers";
import { pageMetadata } from "@/lib/metadata";
import "./pricing.css";

export const metadata = pageMetadata(
  "/pricing",
  "Pricing",
  "Compare website packages and request a quote for web development, AI chatbots or social media setup.",
);

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingTiers />
      <PricingFAQ />
      <CTABanner showPricing={false} />
    </>
  );
}
