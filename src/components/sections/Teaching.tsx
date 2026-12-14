import type { TeachingEntry } from "@/lib/types";
import { ScrollReveal } from "../motion/ScrollReveal";
import { StaggerList } from "../motion/StaggerList";
import { Section } from "../Section";

export function Teaching({
  entries,
  philosophy,
}: {
  entries: TeachingEntry[];
  philosophy: string;
}) {
  const byInstitution = entries.reduce<Record<string, TeachingEntry[]>>((acc, e) => {
    (acc[e.institution] ??= []).push(e);
    return acc;
  }, {});

  return (
    <Section id="teaching" heading="Teaching">
      <ScrollReveal>
        <blockquote className="my-6 border-l-4 border-accent bg-accent-soft/50 py-4 pl-5 pr-4">
          <p className="font-serif text-lg italic leading-relaxed text-primary">
            “{philosophy}”
          </p>
        </blockquote>
      </ScrollReveal>

      {Object.entries(byInstitution).map(([inst, list]) => (
        <div key={inst} className="mb-8">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
            {inst}
          </h3>
          <StaggerList className="space-y-3">
            {list.map((t) => (
              <div
                key={t.id}
                className="rounded-lg border border-border bg-surface p-4 shadow-card"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-serif text-base font-semibold text-primary">
                    {t.course}
                  </h4>
                  <span className="text-xs font-medium text-secondary">
                    {t.level} · {t.year} · {t.role}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{t.description}</p>
              </div>
            ))}
          </StaggerList>
        </div>
      ))}
    </Section>
  );
}
