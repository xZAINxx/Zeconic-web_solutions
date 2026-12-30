import { ArrowUpRight, ArrowRight } from "lucide-react";
import { ProjectPair } from "@/components/portfolio/ProjectPreview";
import { studioProject } from "@/lib/projects";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export default function AboutContent() {
  return (
    <>
      <section className="paper" id="our-site">
        <div className="about-case">
          <a href={studioProject.url} target="_blank" rel="noopener noreferrer">
            <ProjectPair project={studioProject} />
            <span className="text-link">
              Visit zeconic.com <ArrowUpRight size={17} aria-hidden />
              <span className="sr-only">Opens in a new tab</span>
            </span>
          </a>
          <div>
            <h2 className="section-title">What a contractor needs to see</h2>
            <p>
              A contractor with a bid due wants to know what a finished takeoff
              looks like. On our own consulting site, they can inspect a
              drawing, check the quantities and open a sample before sending us
              plans.
            </p>
            <p>
              We start each website with the same question. What does a customer
              need to see before they call?
            </p>
          </div>
        </div>
      </section>
      <SectionWrapper className="about-practice">
        <h2 className="section-title">Working with Zeconic</h2>
        <div>
          <p>
            Bring a recent project, your current website or a list of questions
            customers ask. Together we’ll plan the pages and decide where a
            chatbot could help.
          </p>
          <p>
            You review layouts before we write code. Then we send a working link
            so you can try the site on your phone and computer. We build with
            React and Next.js and can include an editor for your team.
          </p>
          <Link href="/portfolio" className="text-link">
            Explore the portfolio <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
