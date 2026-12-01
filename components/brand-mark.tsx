"use client";

import { useId } from "react";
import {
  brandMarkColors,
  brandMarkDPath,
  brandMarkGradient,
  brandMarkMaskSPath,
} from "@/lib/brand-monogram";

type BrandMarkProps = {
  size?: number;
  className?: string;
};

/** Concept 2: gradient D with bold S cut out (negative space). */
export function BrandMark({ size = 36, className = "" }: BrandMarkProps) {
  const raw = useId();
  const uid = raw.replace(/:/g, "");
  const gradId = `ds-grad-${uid}`;
  const maskId = `ds-mask-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1={brandMarkGradient.x1}
          y1={brandMarkGradient.y1}
          x2={brandMarkGradient.x2}
          y2={brandMarkGradient.y2}
        >
          <stop offset="0" stopColor={brandMarkColors.cyan} />
          <stop offset="1" stopColor={brandMarkColors.blue} />
        </linearGradient>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <path
            d={brandMarkMaskSPath}
            fill="none"
            stroke="#000"
            strokeWidth="6.4"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <path d={brandMarkDPath} fill={`url(#${gradId})`} mask={`url(#${maskId})`} />
    </svg>
  );
}