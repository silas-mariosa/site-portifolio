"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  staggerContainer,
  fadeUp,
  defaultTransition,
  viewportOnce,
} from "@/lib/animations";

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  containerVariants?: Variants;
}

export function StaggerContainer({
  children,
  className,
  containerVariants = staggerContainer,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={variants} transition={defaultTransition} className={className}>
      {children}
    </motion.div>
  );
}
