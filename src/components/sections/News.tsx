"use client";

import { motion } from "framer-motion";
import type { NewsItem } from "@/lib/types";
import { slideInLeft } from "@/lib/motion";
import { useMotion } from "../motion/MotionProvider";
import { Section } from "../Section";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Deterministic formatting (no locale/timezone) to avoid hydration mismatch.
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m) return iso;
  if (!d) return `${MONTHS[m - 1]} ${y}`;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function News({ items }: { items: NewsItem[] }) {
  const { intensity, reduced } = useMotion();
  const latest = items;

  return (
    <Section id="news" heading="News">
      <ul className="space-y-3">
        {latest.map((n, i) => (
          <motion.li
            key={n.date + n.text.slice(0, 20)}
            variants={slideInLeft(intensity, reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-baseline gap-4 rounded-lg border border-border bg-surface px-5 py-3.5 shadow-card"
          >
            <time
              dateTime={n.date}
              className="w-24 shrink-0 text-xs font-semibold uppercase tracking-wide text-accent"
            >
              {formatDate(n.date)}
            </time>
            <p className="flex-1 text-sm leading-relaxed text-secondary">{n.text}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
