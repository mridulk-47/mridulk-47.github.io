"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cardHover } from "@/lib/motion";
import { useMotion } from "./MotionProvider";
import { cn } from "@/lib/utils";

export function MotionCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  const { intensity, reduced } = useMotion();
  return (
    <motion.div
      className={cn(className)}
      variants={cardHover(intensity, reduced)}
      initial="rest"
      whileHover={hover ? "hover" : undefined}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}
