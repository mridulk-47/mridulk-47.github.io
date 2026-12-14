import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { formatYearRange } from "@/lib/utils";
import { Badge } from "./Badge";

const ROLE_TONE: Record<string, "accent" | "green" | "neutral"> = {
  PI: "accent",
  "Co-PI": "green",
  Collaborator: "neutral",
};

const ROLE_LABEL: Record<string, string> = {
  PI: "Principal Investigator",
  "Co-PI": "Co-Principal Investigator",
};

export function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-4 shadow-card transition-all hover:border-accent/40 hover:shadow-hover sm:p-5">
      <h3 className="font-serif text-base font-semibold leading-snug text-primary sm:text-lg">
        {p.title}
      </h3>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Badge tone={ROLE_TONE[p.role] ?? "neutral"}>
          {ROLE_LABEL[p.role] ?? p.role}
        </Badge>
        <span className="text-xs font-medium uppercase tracking-wide text-secondary/80">
          {formatYearRange(p.period_start, p.period_end)}
          {p.period_end === null ? "–present" : ""}
        </span>
      </div>
      {p.funder && (
        <p className="mt-2 text-sm text-secondary">
          {p.funder}
          {p.amount ? ` · ${p.amount}` : ""}
        </p>
      )}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">{p.description}</p>
      {p.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-black/[0.04] px-2 py-0.5 text-[11px] text-secondary"
            >
              {t}
            </span>
          ))}
        </div>
      )}
      {p.links.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3 border-t border-border pt-3">
          {p.links.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              {l.label} <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
