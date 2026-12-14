import Link from "next/link";
import type { Project } from "@/lib/types";
import { MotionCard } from "../motion/MotionCard";
import { StaggerList } from "../motion/StaggerList";
import { ProjectCard } from "../ProjectCard";
import { Section } from "../Section";

const MAX_HOME_CARDS = 4;

export function Projects({ projects }: { projects: Project[] }) {
  const shown = projects.slice(0, MAX_HOME_CARDS);
  const hasMore = projects.length > MAX_HOME_CARDS;

  return (
    <Section
      id="projects"
      heading="Projects"
      subtitle="Research projects, hackathons, and academic work."
    >
      <StaggerList className="grid gap-4 sm:grid-cols-2">
        {shown.map((p) => (
          <MotionCard key={p.id} className="h-full">
            <ProjectCard project={p} />
          </MotionCard>
        ))}
      </StaggerList>
      {hasMore && (
        <p className="mt-5 text-sm">
          <Link href="/projects" className="font-medium text-accent hover:underline">
            View all projects →
          </Link>
        </p>
      )}
    </Section>
  );
}
