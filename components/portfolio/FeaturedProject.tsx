import { ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export default function FeaturedProject() {
  return (
    <SectionWrapper className="!py-0">
      <a
        href="https://zeconic.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group grid items-center gap-6 border-y border-border py-10 md:grid-cols-[3fr_2fr] md:gap-14"
      >
        <ProjectPreview src="/screenshots/zeconic.png" priority />
        <span className="sr-only">Opens in a new tab. </span>
        <div>
          <h2 className="section-title group-hover:text-primary">
            Zeconic Project Solutions
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-textSecondary">
            Our construction consulting site gives contractors direct access to
            quantity takeoffs, shop drawings and project consultations.
          </p>
          <p className="mt-6 font-medium text-primary">
            Visit zeconic.com{" "}
            <span aria-hidden>
              <ArrowUpRight aria-hidden className="inline" size={21} />
            </span>
          </p>
        </div>
      </a>
    </SectionWrapper>
  );
}
