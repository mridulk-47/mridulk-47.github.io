"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  heading,
  subtitle,
  children,
  className,
}: {
  id: string;
  heading: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-10 first:pt-4", className)}>
      <motion.h2
        className="font-serif text-2xl font-semibold text-primary sm:text-3xl"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="heading-underline">{heading}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          className="mt-2 max-w-2xl text-[15px] leading-relaxed text-secondary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitle}
        </motion.p>
      )}
      <div className="mt-6">{children}</div>
    </section>
  );
}
