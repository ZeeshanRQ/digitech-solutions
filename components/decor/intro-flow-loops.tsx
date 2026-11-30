"use client";

import { motion, useReducedMotion } from "framer-motion";

type IntroFlowLoopsProps = {
  className?: string;
};

const paths = [
  {
    d: "M-20 80 C120 20 280 140 520 60 S900 20 1120 100",
    strokeWidth: 2,
    opacity: 0.85,
    delay: 0,
  },
  {
    d: "M40 320 C220 420 400 260 620 340 S960 440 1180 300",
    strokeWidth: 1.75,
    opacity: 0.65,
    delay: 0.15,
  },
  {
    d: "M100 40 Q400 200 700 120 T1100 200",
    strokeWidth: 1.25,
    opacity: 0.45,
    delay: 0.3,
  },
];

export function IntroFlowLoops({ className = "" }: IntroFlowLoopsProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="introLoopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
          <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0891b2" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {paths.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          stroke="url(#introLoopGrad)"
          strokeWidth={p.strokeWidth}
          strokeLinecap="round"
          opacity={p.opacity}
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.6, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}