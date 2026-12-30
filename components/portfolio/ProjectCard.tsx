import { ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group"
    >
      <ProjectPreview src={project.screenshotPath} />
      <h2 className="mt-6 flex justify-between text-3xl font-semibold tracking-tight group-hover:text-primary">
        {project.name}
        <span aria-hidden>
          <ArrowUpRight aria-hidden className="inline" size={21} />
        </span>
      </h2>
      <p className="mt-2 max-w-lg leading-relaxed text-textSecondary">
        {project.description}
      </p>
      <span className="sr-only">Visit {project.displayUrl} in a new tab</span>
    </a>
  );
}
