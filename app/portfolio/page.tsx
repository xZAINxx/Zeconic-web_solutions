import { CTABanner } from "@/components/home/CTABanner";
import { ProjectIndex } from "@/components/portfolio/ProjectIndex";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/portfolio",
  "Portfolio",
  "Browse websites for contractors, a software studio and a textile brand built by Zeconic Web Solutions.",
);

export default function PortfolioPage() {
  return (
    <>
      <ProjectIndex />
      <CTABanner showPricing />
    </>
  );
}
