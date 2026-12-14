"use client";

import { motion } from "framer-motion";
import { Children, isValidElement, type ReactNode } from "react";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { useMotion } from "./MotionProvider";

export function StaggerList({
  children,
  className,
  itemClassName,
}: {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
}) {
  const { intensity, reduced } = useMotion();
  return (
    <motion.div
      className={className}
      variants={staggerContainer(intensity, reduced)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {Children.map(children, (child) =>
        isValidElement(child) ? (
          <motion.div variants={fadeUp(intensity, reduced)} className={itemClassName}>
            {child}
          </motion.div>
        ) : (
          child
        ),
      )}
    </motion.div>
  );
}
