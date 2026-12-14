import type { Metadata } from "next";
import { getResearchAreas } from "@/lib/content";
import { ResearchCard } from "@/components/ResearchCard";
import { StaggerList } from "@/components/motion/StaggerList";

export const metadata: Metadata = {
  title: "Research",
  description: "Research areas and thrusts.",
};

export default function ResearchPage() {
  const areas = getResearchAreas();
  return (
    <div>
      <header className="pb-2 pt-10">
        <h1 className="font-serif text-3xl font-bold text-primary">Research</h1>
        <p className="mt-2 text-[15px] text-secondary">
          Research thrusts and ongoing directions.
        </p>
      </header>
      <StaggerList className="mt-8 grid gap-4 sm:grid-cols-2">
        {areas.map((a) => (
          <ResearchCard key={a.id} area={a} />
        ))}
      </StaggerList>
    </div>
  );
}
