"use client";

import { motion } from "framer-motion";
import type { Qualification } from "@/lib/types";
import { useMotion } from "../motion/MotionProvider";
import { TRANSITION } from "@/lib/motion";
import { Section } from "../Section";

export function Qualifications({ items }: { items: Qualification[] }) {
  const { intensity, reduced } = useMotion();
  const dist = reduced ? 0 : intensity === "subtle" ? 8 : intensity === "expressive" ? 48 : 24;

  return (
    <Section
      id="qualifications"
      heading="Qualifications"
      subtitle="Education and training, in reverse chronological order."
    >
    <div className="relative pl-8">
      {/* Draw-in timeline line */}
      <motion.div
        aria-hidden
        className="absolute left-[7px] top-1 h-full w-px origin-top bg-accent/40"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="space-y-8">
        {items.map((q, i) => (
          <motion.div
            key={q.id}
            className="relative"
            initial={{ opacity: 0, x: -dist }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ ...TRANSITION, delay: i * 0.08 }}
          >
            <span
              aria-hidden
              className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg"
            />
            <div className="rounded-lg border border-border bg-surface p-5 shadow-card">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-primary">{q.degree}</h3>
                <span className="text-sm font-medium text-accent">
                  {q.year_start}–{q.year_end}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-secondary">{q.field}</p>
              <p className="text-sm text-secondary">{q.institution}</p>
              {q.board && (
                <p className="text-sm text-secondary">
                  <span className="font-medium text-primary">Board:</span> {q.board}
                </p>
              )}
              {q.thesis && (
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  <span className="font-medium text-primary">Thesis:</span> {q.thesis}
                </p>
              )}
              {q.advisor && (
                <p className="mt-1 text-sm text-secondary">
                  <span className="font-medium text-primary">Advisor:</span> {q.advisor}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    </Section>
  );
}
