"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Publication, PublicationType, SiteMetrics } from "@/lib/types";
import { fadeUp } from "@/lib/motion";
import { useMotion } from "./motion/MotionProvider";
import { AnimatedNumber } from "./motion/AnimatedNumber";
import { PublicationCard } from "./PublicationCard";
import { cn } from "@/lib/utils";

const TYPE_OPTIONS: { label: string; value: PublicationType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Journal", value: "journal" },
  { label: "Conference", value: "conference" },
  { label: "Preprint", value: "preprint" },
  { label: "Book Chapter", value: "book-chapter" },
  { label: "Dataset", value: "dataset" },
];

const AUTHORSHIP_OPTIONS = [
  { label: "All", value: "all" },
  { label: "First author (me)", value: "first" },
  { label: "Co-author", value: "coauthor" },
  { label: "Corresponding (me)", value: "corresponding" },
] as const;

const STATUS_OPTIONS = ["All", "Published", "Accepted", "Under Review", "Ongoing"] as const;

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-20 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-secondary">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "border-accent bg-accent text-white"
          : "border-border bg-surface text-secondary hover:border-accent/40 hover:text-primary",
      )}
    >
      {children}
    </button>
  );
}

export function PublicationsBrowser({
  publications,
  myName,
  metrics,
}: {
  publications: Publication[];
  myName: string;
  metrics: SiteMetrics;
}) {
  const { intensity, reduced } = useMotion();
  const filterRef = useRef<HTMLDivElement>(null);
  const [years, setYears] = useState<Set<number>>(new Set());
  const [type, setType] = useState<PublicationType | "all">("all");
  const [authorship, setAuthorship] = useState<string>("all");
  const [status, setStatus] = useState<string>("All");
  const [query, setQuery] = useState("");

  const allYears = useMemo(
    () => Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a),
    [publications],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((p) => {
      if (years.size > 0 && !years.has(p.year)) return false;
      if (type !== "all" && p.type !== type) return false;
      if (authorship === "first" && !p.isFirstAuthor) return false;
      if (authorship === "corresponding" && !p.isCorresponding) return false;
      if (authorship === "coauthor" && p.isFirstAuthor) return false;
      if (status !== "All" && p.status !== status) return false;
      if (q) {
        const hay = `${p.title} ${p.venue} ${p.authorString}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [publications, years, type, authorship, status, query]);

  const grouped = useMemo(() => {
    const map = new Map<number, Publication[]>();
    for (const p of filtered) {
      const arr = map.get(p.year) ?? [];
      arr.push(p);
      map.set(p.year, arr);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  const hasFilters =
    years.size > 0 || type !== "all" || authorship !== "all" || status !== "All" || query !== "";

  function clearFilters() {
    setYears(new Set());
    setType("all");
    setAuthorship("all");
    setStatus("All");
    setQuery("");
  }

  function toggleYear(y: number) {
    setYears((prev) => {
      const next = new Set(prev);
      if (next.has(y)) next.delete(y);
      else next.add(y);
      return next;
    });
  }

  const itemVariants = fadeUp(intensity, reduced);

  // Publish filter-bar height so sticky year headings can offset below it.
  useEffect(() => {
    const el = filterRef.current;
    if (!el) return;
    const update = () =>
      document.documentElement.style.setProperty("--filter-height", `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div>
      <header className="pb-2 pt-10">
        <h1 className="font-serif text-3xl font-bold text-primary">Publications</h1>
        <p className="mt-2 text-[15px] text-secondary">
          Journal articles, conference papers, preprints, and datasets.
        </p>
      </header>

      {/* Research metrics — shown only on this page */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            { label: "h-index", value: metrics.h_index },
            { label: "Citations", value: metrics.citations },
            { label: "i10-index", value: metrics.i10 },
            { label: "Funded projects", value: metrics.funded_projects },
          ] as const
        ).map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-border bg-surface px-4 py-3 shadow-card"
          >
            <p className="font-serif text-2xl font-bold text-primary">
              <AnimatedNumber value={m.value} />
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-secondary">
              {m.label}
            </p>
          </div>
        ))}
      </div>

      {/* Filter bar — sticky under the anchor nav */}
      <div
        ref={filterRef}
        className="sticky z-30 -mx-5 mb-6 border-y border-border/70 bg-bg/90 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
        style={{ top: "var(--nav-height, 45px)" }}
      >
        <div className="space-y-3">
          <FilterGroup label="Year">
            {allYears.map((y) => (
              <Chip key={y} active={years.has(y)} onClick={() => toggleYear(y)}>
                {y}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup label="Type">
            {TYPE_OPTIONS.map((o) => (
              <Chip key={o.value} active={type === o.value} onClick={() => setType(o.value)}>
                {o.label}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup label="Author">
            {AUTHORSHIP_OPTIONS.map((o) => (
              <Chip
                key={o.value}
                active={authorship === o.value}
                onClick={() => setAuthorship(o.value)}
              >
                {o.label}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup label="Status">
            {STATUS_OPTIONS.map((s) => (
              <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
                {s}
              </Chip>
            ))}
          </FilterGroup>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <label className="relative flex-1 sm:max-w-xs">
              <span className="sr-only">Search publications</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, venue, author…"
                className="w-full rounded-md border border-border bg-surface py-2 pl-9 pr-8 text-sm text-primary placeholder:text-secondary/70 focus:border-accent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-secondary hover:text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
            <p className="text-sm text-secondary" aria-live="polite">
              Showing <AnimatedNumber value={filtered.length} /> of{" "}
              <AnimatedNumber value={publications.length} />
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-accent hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grouped results */}
      <div className="space-y-10">
        <AnimatePresence mode="popLayout">
          {grouped.map(([year, pubs]) => (
            <motion.section key={year} layout>
              <motion.h2
                className="sticky z-20 -mx-1 bg-bg/90 px-1 py-2 font-serif text-xl font-semibold text-primary backdrop-blur-sm"
                style={{
                  top: "calc(var(--nav-height, 45px) + var(--filter-height, 90px) + 8px)",
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                {year}
              </motion.h2>
              <motion.div layout className="mt-3 space-y-4">
                <AnimatePresence mode="popLayout">
                  {pubs.map((pub) => (
                    <motion.div
                      key={pub.id}
                      layout
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                    >
                      <PublicationCard pub={pub} myName={myName} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.section>
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-secondary">
            No publications match the current filters.{" "}
            <button type="button" onClick={clearFilters} className="font-medium text-accent hover:underline">
              Clear filters
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
