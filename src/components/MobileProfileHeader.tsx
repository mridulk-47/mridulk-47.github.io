"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import type { SiteConfig } from "@/lib/types";

export function MobileProfileHeader({ config }: { config: SiteConfig }) {
  const { scrollY } = useScroll();
  const compact = useTransform(scrollY, [0, 220], [0, 1]);
  const fade = useTransform(compact, [0, 0.6], [1, 0]);
  const padTop = useTransform(compact, [0, 1], [12, 6]);
  const padBottom = useTransform(compact, [0, 1], [12, 8]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <motion.header
      className="no-print border-b border-border/70 bg-bg/90 backdrop-blur-md lg:hidden"
      initial={false}
      style={{ opacity: mounted ? 1 : 0 }}
    >
      <motion.div
        className="flex items-center gap-3 px-4"
        style={{ paddingTop: padTop, paddingBottom: padBottom }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={config.photo}
          alt=""
          className="h-11 w-11 shrink-0 rounded-md border border-border object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-[15px] font-semibold text-primary">
            {config.name}
          </p>
          <motion.p className="truncate text-xs text-secondary" style={{ opacity: fade }}>
            {config.institution}
          </motion.p>
        </div>
        <motion.a
          href={`mailto:${config.email}`}
          aria-label="Email"
          className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary"
          style={{ opacity: fade }}
        >
          Email
        </motion.a>
      </motion.div>
    </motion.header>
  );
}
