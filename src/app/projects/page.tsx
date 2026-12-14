import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { MotionCard } from "@/components/motion/MotionCard";
import { StaggerList } from "@/components/motion/StaggerList";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research projects, hackathons, and academic work.",
};

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <div>
      <header className="pb-2 pt-10">
        <h1 className="font-serif text-3xl font-bold text-primary">Projects</h1>
        <p className="mt-2 text-[15px] text-secondary">
          Research projects, grants, and collaborations.
        </p>
      </header>
      <StaggerList className="mt-8 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <MotionCard key={p.id} className="h-full">
            <ProjectCard project={p} />
          </MotionCard>
        ))}
      </StaggerList>
    </div>
  );
}
