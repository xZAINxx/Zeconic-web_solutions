import { CTABanner } from "@/components/home/CTABanner";
import FeaturedProject from "@/components/portfolio/FeaturedProject";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Portfolio | Zeconic Web Solutions" },
  description:
    "Browse websites for contractors, a software studio and a textile brand built by Zeconic Web Solutions.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <FeaturedProject />
      <ProjectGrid />
      <CTABanner showPricing />
    </>
  );
}
