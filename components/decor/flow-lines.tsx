type FlowLinesProps = {
  className?: string;
};

/** Original decorative accents — not copied from competitor sites */
export function FlowLines({ className = "" }: FlowLinesProps) {
  return (
    <svg
      className={`pointer-events-none absolute text-accent-400/50 ${className}`}
      viewBox="0 0 400 300"
      fill="none"
      aria-hidden
    >
      <path
        d="M20 40 Q120 10 200 80 T380 30"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 180 Q100 220 180 160 T360 200"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="320" cy="90" r="4" fill="currentColor" opacity="0.8" />
      <circle cx="60" cy="200" r="3" fill="currentColor" opacity="0.5" />
    </svg>
  );
}