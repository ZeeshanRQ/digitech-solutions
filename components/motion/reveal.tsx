"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Render the animated wrapper as a list item so <li> stays a direct child of <ul>/<ol>. */
  as?: "div" | "li";
};

/** Subtle in-view motion — content stays visible (opacity 1) for SSR, export, and no-JS. */
export function Reveal({ children, className, delay = 0, y = 12, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return as === "li" ? <li className={className}>{children}</li> : <div className={className}>{children}</div>;
  }

  const Tag = as === "li" ? motion.li : motion.div;

  return (
    <Tag
      className={className}
      initial={{ opacity: 1, y: Math.min(y, 14) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}