import { ArrowUpRight, ArrowRight } from "lucide-react";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export default function AboutContent() {
  return (
    <>
      <SectionWrapper className="grid gap-7 border-t border-border md:grid-cols-[2fr_3fr] md:gap-16">
        <div>
          <h2 className="section-title">Our roots in construction</h2>
          <a
            className="group mt-8 block max-w-md"
            href="https://zeconic.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ProjectPreview src="/screenshots/zeconic.png" />
            <span className="mt-3 block text-sm text-primary group-hover:underline">
              Visit zeconic.com{" "}
              <ArrowUpRight aria-hidden className="inline" size={16} />
            </span>
          </a>
        </div>
        <div className="max-w-xl space-y-5 text-lg leading-relaxed text-textSecondary">
          <p>
            Our own business, Zeconic Project Solutions, helps contractors with
            quantity takeoffs, shop drawings and scheduling. On our website, a
            contractor with plans in hand needs a short path from finding the
            right service to requesting a quote.
          </p>
          <p>
            We start client projects with the same question. What does your
            customer need to do next? For a salon, it might be booking a visit.
            For an HVAC contractor, it might be checking the service area before
            calling.
          </p>
          <Link
            href="/portfolio"
            className="inline-flex min-h-11 items-center text-base font-medium text-primary hover:underline"
          >
            Explore the portfolio{" "}
            <ArrowRight aria-hidden className="ml-2" size={17} />
          </Link>
        </div>
      </SectionWrapper>
      <SectionWrapper className="grid gap-7 border-t border-border md:grid-cols-[2fr_3fr] md:gap-16">
        <h2 className="section-title">Your first meeting</h2>
        <div className="max-w-xl space-y-5 text-lg leading-relaxed text-textSecondary">
          <p>
            Bring your current website, a few examples of your work or a list of
            questions customers ask you. We’ll use those to plan the pages and
            decide whether a chatbot would be useful.
          </p>
          <p>
            We share layouts before coding, then send a working preview for you
            to try on your phone and computer. We build with React and Next.js
            and can add an editor if you want to update the site yourself.
          </p>
          <Link
            className="inline-flex min-h-11 items-center text-base font-medium text-primary hover:underline"
            href="/pricing"
          >
            Compare website packages{" "}
            <ArrowRight aria-hidden className="ml-2" size={17} />
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
