"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const pathname = usePathname();
  if (pathname === "/publications") return null;
  return <motion.div className="scroll-progress no-print" style={{ scaleX }} />;
}
