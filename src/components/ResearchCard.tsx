import type { ResearchArea } from "@/lib/types";

export function ResearchCard({ area }: { area: ResearchArea }) {
  return (
    <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 shadow-card transition-shadow hover:shadow-hover">
      <h3 className="font-serif text-lg font-semibold text-primary">{area.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">{area.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {area.keywords.map((k) => (
          <span
            key={k}
            className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-accent-strong"
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}
