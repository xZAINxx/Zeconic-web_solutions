import { pageMetadata } from "@/lib/metadata";
import { HomeScroll } from "@/components/home/HomeScroll";
import { CTABanner } from "@/components/home/CTABanner";
import { Hero } from "@/components/home/Hero";
import { PortfolioTeaser } from "@/components/home/PortfolioTeaser";
import { Process } from "@/components/home/Process";
import { ServicesPreview } from "@/components/home/ServicesPreview";

export const metadata = pageMetadata(
  "/",
  "Websites and AI chatbots for small businesses",
  "Explore working websites, try a sample chatbot and plan a project with Zeconic Web Solutions. We work with small businesses across the US.",
);

export default function Home() {
  return (
    <HomeScroll>
      <Hero />
      <PortfolioTeaser />
      <ServicesPreview />
      <Process />
      <CTABanner />
    </HomeScroll>
  );
}
