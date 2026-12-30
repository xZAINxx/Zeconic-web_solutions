import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <SectionWrapper
      aria-label="Client websites"
      className="grid gap-x-9 gap-y-14 md:grid-cols-2"
    >
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </SectionWrapper>
  );
}
