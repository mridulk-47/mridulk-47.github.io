"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ServiceEntry } from "@/lib/types";
import { comparePeriodEntries, formatYearRange } from "@/lib/utils";
import { TRANSITION } from "@/lib/motion";
import { Section } from "../Section";

const CATEGORY_ORDER = [
  "Program Committee",
  "Journal Review",
  "Conference Review",
  "University Service",
  "Conference Presentations",
  "Editorial",
  "Grant Review",
  "Outreach",
];

export function Service({ items }: { items: ServiceEntry[] }) {
  const groups = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    entries: items.filter((s) => s.category === cat),
  }))
    .filter((g) => g.entries.length > 0)
    .sort((a, b) => comparePeriodEntries(a.entries[0], b.entries[0]));

  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g) => [g.category, true])),
  );

  return (
    <Section
      id="service"
      heading="Service"
      subtitle="Peer review, program committees, conferences, and university service."
    >
      <div className="space-y-3">
        {groups.map((g) => {
          const isOpen = open[g.category] ?? true;
          return (
            <div
              key={g.category}
              className="overflow-hidden rounded-lg border border-border bg-surface shadow-card"
            >
              <button
                type="button"
                onClick={() => setOpen((o) => ({ ...o, [g.category]: !isOpen }))}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between px-5 py-3.5 text-left"
              >
                <span className="font-serif text-base font-semibold text-primary">
                  {g.category}
                  <span className="ml-2 text-xs font-sans font-normal text-secondary">
                    {g.entries.length} {g.entries.length === 1 ? "role" : "roles"}
                  </span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={TRANSITION}
                >
                  <ChevronDown className="h-4 w-4 text-secondary" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={TRANSITION}
                  >
                    <ul className="divide-y divide-border border-t border-border">
                      {g.entries.map((s) => (
                        <li
                          key={s.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-primary">{s.role}</p>
                            <p className="text-sm text-secondary">{s.organization}</p>
                            {s.details && (
                              <p className="text-xs text-secondary/80">{s.details}</p>
                            )}
                          </div>
                          <span className="text-xs font-medium text-secondary">
                            {formatYearRange(s.year_start, s.year_end)}
                            {s.year_end === null ? "–present" : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
