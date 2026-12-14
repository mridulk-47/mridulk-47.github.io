"use client";

import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";
import { useRef } from "react";
import type { SiteConfig } from "@/lib/types";
import { useMotion } from "../motion/MotionProvider";

export function Hero({ config }: { config: SiteConfig }) {
  const { reduced } = useMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const mask = useMotionTemplate`radial-gradient(240px circle at ${sx}px ${sy}px, black 0%, transparent 70%)`;

  return (
    <section id="biography" className="relative overflow-hidden py-12">
      {/* Mouse-reactive dotted grid */}
      {!reduced && (
        <motion.div
          aria-hidden
          className="dot-grid pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ maskImage: mask, WebkitMaskImage: mask }}
          onMouseMove={(e) => {
            const r = ref.current?.getBoundingClientRect();
            if (!r) return;
            mx.set(e.clientX - r.left);
            my.set(e.clientY - r.top);
          }}
          onMouseLeave={() => {
            mx.set(-999);
            my.set(-999);
          }}
        />
      )}

      <div ref={ref} className="relative">
        <motion.h1
          className="font-serif text-4xl font-bold leading-[1.1] text-primary sm:text-5xl"
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {config.name.replace(/^Dr\.\s*/, "")}
        </motion.h1>

        <motion.div
          className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-secondary"
          initial={{ opacity: 0, y: reduced ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {(config.bio_paragraphs ?? [config.bio_short]).map((p, i) => (
            <p key={i} className="leading-relaxed">
              {p}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
