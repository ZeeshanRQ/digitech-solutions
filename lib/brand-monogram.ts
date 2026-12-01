/** Negative-space S mark — gradient D with S cut out via mask */

export const brandMarkColors = {
  navy: "#0f2940",
  cyan: "#22d3ee",
  blue: "#2563eb",
} as const;

/** S cut-out stroke in the mask */
export const brandMarkMaskSPath =
  "M40.74 20.35 A8.2 8.2 0 1 0 33.5 32.40 A8.30 8.30 0 1 1 26.17 44.60";

/** Solid D bowl shape */
export const brandMarkDPath = "M14 7 H30 A25 25 0 0 1 30 57 H14 Q8 57 8 51 V13 Q8 7 14 7 Z";

export const brandMarkGradient = {
  x1: 8,
  y1: 7,
  x2: 55,
  y2: 57,
} as const;