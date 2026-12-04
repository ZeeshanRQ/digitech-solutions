"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: "div" | "li";
  className?: string;
  delay?: number;
  y?: number;
};

/** Subtle in-view motion — content stays visible (opacity 1) for SSR, export, and no-JS. */
export function Reveal({ children, as = "div", className, delay = 0, y = 12 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Element = as;
    return <Element className={className}>{children}</Element>;
  }

  const MotionElement = as === "li" ? motion.li : motion.div;

  return (
    <MotionElement
      className={className}
      initial={{ opacity: 1, y: Math.min(y, 14) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionElement>
  );
}