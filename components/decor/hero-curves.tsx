type HeroCurvesProps = {
  className?: string;
};

export function HeroCurves({ className = "" }: HeroCurvesProps) {
  return (
    <svg
      className={`hero-curves pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
    >
      <path
        className="hero-curve-path"
        d="M-40 120 C180 40 420 200 640 100 S980 40 1180 160"
        stroke="url(#curveGrad1)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className="hero-curve-path hero-curve-delay"
        d="M80 420 C280 520 520 320 720 400 S1020 500 1240 380"
        stroke="url(#curveGrad2)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        className="hero-curve-path"
        d="M200 80 Q500 280 900 220 T1150 320"
        stroke="#22d3ee"
        strokeWidth="1.5"
        strokeDasharray="8 12"
        opacity="0.45"
      />
      <defs>
        <linearGradient id="curveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0891b2" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="curveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f2940" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.65" />
        </linearGradient>
      </defs>
    </svg>
  );
}