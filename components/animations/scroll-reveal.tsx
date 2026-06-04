"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { fadeUp, defaultTransition, viewportOnce } from "@/lib/animations";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  duration?: number;
}

export default function ScrollReveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  duration,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
      transition={{
        ...defaultTransition,
        delay,
        ...(duration !== undefined ? { duration } : {}),
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
