import { CTABanner } from "@/components/home/CTABanner";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesPage from "@/components/services/ServicesPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/services",
  "Services",
  "Custom web development, AI chatbots, and social media setup for small businesses across the US.",
);

export default function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesPage />
      <CTABanner />
    </>
  );
}
