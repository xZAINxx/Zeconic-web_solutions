"use client";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ProjectViewer } from "./ProjectViewer";
import { projects, studioProject } from "@/lib/projects";
import { Button } from "@/components/ui/Button";

const work = [studioProject, ...projects];
export function ProjectIndex() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const items = work.map((p) => document.getElementById(p.id)!);
    let scheduled = 0;
    function evaluate() {
      scheduled = 0;
      let current = 0;
      for (let i = 1; i < items.length; i++) {
        if (items[i].getBoundingClientRect().top < window.innerHeight * 0.46)
          current = i;
      }
      setActive(current);
    }
    const change = () => {
      if (!scheduled) scheduled = requestAnimationFrame(evaluate);
    };
    change();
    window.addEventListener("scroll", change, { passive: true });
    window.addEventListener("resize", change);
    return () => {
      window.removeEventListener("scroll", change);
      window.removeEventListener("resize", change);
      cancelAnimationFrame(scheduled);
    };
  }, []);
  return (
    <div className="portfolio-layout page-intro">
      <div className="portfolio-menu">
        <h1>Portfolio</h1>
        <nav aria-label="Project index">
          {work.map((p, index) => (
            <a
              key={p.id}
              aria-current={active === index ? "location" : undefined}
              href={"#" + p.id}
            >
              {p === studioProject ? "Zeconic" : p.name}
              <ArrowDown size={17} aria-hidden />
            </a>
          ))}
        </nav>
      </div>
      <div>
        {work.map((p, i) => (
          <article key={p.id} className="project-case" id={p.id}>
            <div className="case-heading">
              <div>
                <p>{p.industry}</p>
                <h2>{p.name}</h2>
              </div>
              <Button
                href={p.url}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Visit site " + p.displayUrl + " in a new tab"}
              >
                Visit site <ArrowUpRight size={17} aria-hidden />
              </Button>
            </div>
            <ProjectViewer project={p} priority={i === 0} />
            <div className="case-caption">
              <p>{p.description}</p>
              <p>{p.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
