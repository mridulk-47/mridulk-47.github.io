import { MapPin } from "lucide-react";
import type { ExperienceEntry } from "@/lib/types";
import { formatYearRange } from "@/lib/utils";
import { Badge } from "../Badge";
import { StaggerList } from "../motion/StaggerList";
import { Section } from "../Section";

export function Experience({ items }: { items: ExperienceEntry[] }) {
  return (
    <Section
      id="experience"
      heading="Experience"
      subtitle="Work positions, internships, and professional roles."
    >
      <StaggerList className="space-y-3">
        {items.map((e) => (
          <div
            key={e.id}
            className="rounded-lg border border-border bg-surface p-5 shadow-card"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-semibold text-primary">{e.role}</h3>
                <p className="mt-0.5 text-sm font-medium text-secondary">
                  {e.organization}
                  {e.location && (
                    <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-secondary/80">
                      <MapPin className="h-3 w-3" />
                      {e.location}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="accent">{e.type}</Badge>
                <span className="text-sm font-medium text-accent">
                  {formatYearRange(e.year_start, e.year_end)}
                  {e.year_end === null ? "–present" : ""}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-secondary">{e.description}</p>
          </div>
        ))}
      </StaggerList>
    </Section>
  );
}
