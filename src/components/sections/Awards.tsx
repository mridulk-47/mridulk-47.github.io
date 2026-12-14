"use client";

import { motion } from "framer-motion";
import type { Award } from "@/lib/types";
import { Badge } from "../Badge";
import { useMotion } from "../motion/MotionProvider";
import { TRANSITION } from "@/lib/motion";
import { Section } from "../Section";

export function Awards({ items }: { items: Award[] }) {
  const { intensity, reduced } = useMotion();
  const dist = reduced ? 0 : intensity === "subtle" ? 8 : intensity === "expressive" ? 48 : 24;

  return (
    <Section
      id="awards"
      heading="Awards & Honors"
      subtitle="Scholarships, competition wins, and publication recognitions."
    >
    <div className="relative pl-8">
      <motion.div
        aria-hidden
        className="absolute left-[7px] top-1 h-full w-px origin-top bg-accent/40"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="space-y-6">
        {items.map((a, i) => (
          <motion.div
            key={a.id}
            className="relative"
            initial={{ opacity: 0, x: -dist }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ ...TRANSITION, delay: i * 0.06 }}
          >
            <span
              aria-hidden
              className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg"
            />
            <div className="rounded-lg border border-border bg-surface p-5 shadow-card">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-primary">{a.title}</h3>
                <span className="text-sm font-semibold text-accent">{a.year}</span>
              </div>
              <p className="mt-0.5 text-sm text-secondary">{a.organization}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge tone="neutral">{a.category}</Badge>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{a.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    </Section>
  );
}
