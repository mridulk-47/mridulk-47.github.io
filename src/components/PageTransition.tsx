"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransition } from "@/lib/motion";
import { useMotion } from "./motion/MotionProvider";

export function PageTransition({ children }: { children: ReactNode }) {
  const { intensity, reduced } = useMotion();
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition(intensity, reduced)}
    >
      {children}
    </motion.div>
  );
}
