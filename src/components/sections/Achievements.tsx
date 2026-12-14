import type { Achievement } from "@/lib/types";
import { Badge } from "../Badge";
import { MotionCard } from "../motion/MotionCard";
import { StaggerList } from "../motion/StaggerList";
import { Section } from "../Section";

export function Achievements({ items }: { items: Achievement[] }) {
  return (
    <Section
      id="achievements"
      heading="Achievements"
      subtitle="Invited talks, athletics, leadership, and academic honors."
    >
      <StaggerList className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <MotionCard key={a.id} className="h-full">
            <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 shadow-card">
              <div className="flex items-start justify-between gap-2">
                <Badge tone="accent">{a.category}</Badge>
                <span className="text-sm font-semibold text-accent">{a.year}</span>
              </div>
              <h3 className="mt-3 font-serif text-base font-semibold leading-snug text-primary">
                {a.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">
                {a.description}
              </p>
            </div>
          </MotionCard>
        ))}
      </StaggerList>
    </Section>
  );
}
