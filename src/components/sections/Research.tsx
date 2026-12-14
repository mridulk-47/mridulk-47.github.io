import Link from "next/link";
import type { ResearchArea } from "@/lib/types";
import { ResearchCard } from "../ResearchCard";
import { StaggerList } from "../motion/StaggerList";
import { Section } from "../Section";

const MAX_HOME_CARDS = 4;

export function Research({ areas }: { areas: ResearchArea[] }) {
  const shown = areas.slice(0, MAX_HOME_CARDS);
  const hasMore = areas.length > MAX_HOME_CARDS;

  return (
    <Section
      id="research"
      heading="Research"
      subtitle="Interconnected thrusts with one goal: machine learning that people can actually trust."
    >
      <StaggerList className="grid gap-4 sm:grid-cols-2">
        {shown.map((a) => (
          <ResearchCard key={a.id} area={a} />
        ))}
      </StaggerList>
      {hasMore && (
        <p className="mt-5 text-sm">
          <Link href="/research" className="font-medium text-accent hover:underline">
            View all research →
          </Link>
        </p>
      )}
    </Section>
  );
}
