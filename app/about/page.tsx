import AboutContent from "@/components/about/AboutContent";
import AboutHero from "@/components/about/AboutHero";
import { CTABanner } from "@/components/home/CTABanner";
import { pageMetadata } from "@/lib/metadata";
import "./about.css";

export const metadata = pageMetadata(
  "/about",
  "About",
  "Zeconic Web Solutions is the web and AI division of Zeconic LLC. We build custom websites and AI tools for small businesses across the US.",
);

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutContent />
      <CTABanner />
    </>
  );
}
