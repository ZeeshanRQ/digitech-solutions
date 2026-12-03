export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Abstract analytics and automation illustration"
    >
      <defs>
        <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="hg2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <rect x="40" y="48" width="400" height="300" rx="24" fill="url(#hg2)" stroke="rgba(255,255,255,0.12)" />
      <rect x="64" y="72" width="352" height="52" rx="12" fill="rgba(8,26,40,0.65)" stroke="rgba(34,211,238,0.25)" />
      <circle cx="88" cy="98" r="8" fill="#22d3ee" />
      <circle cx="108" cy="98" r="8" fill="#fbbf24" opacity="0.8" />
      <circle cx="128" cy="98" r="8" fill="#f472b6" opacity="0.7" />
      <rect x="64" y="148" width="160" height="120" rx="14" fill="rgba(8,26,40,0.55)" stroke="rgba(255,255,255,0.08)" />
      <path
        d="M80 228 L110 198 L140 212 L176 172 L208 188"
        stroke="url(#hg1)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="244" y="148" width="172" height="56" rx="12" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.35)" />
      <rect x="244" y="220" width="172" height="48" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
      <rect x="260" y="236" width="72" height="16" rx="8" fill="rgba(34,211,238,0.35)" />
      <circle cx="388" cy="244" r="14" fill="#25D366" opacity="0.85" />
      <path
        d="M120 320 Q200 360 280 320 T440 320"
        stroke="rgba(34,211,238,0.4)"
        strokeWidth="2"
        strokeDasharray="6 8"
        fill="none"
      />
      <rect x="168" y="300" width="144" height="88" rx="20" fill="rgba(15,41,64,0.85)" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" />
      <text x="192" y="340" fill="rgba(255,255,255,0.85)" fontSize="13" fontFamily="system-ui,sans-serif" fontWeight="600">
        QA + Ads
      </text>
      <text x="192" y="362" fill="rgba(103,232,249,0.9)" fontSize="11" fontFamily="system-ui,sans-serif">
        Search → WhatsApp leads
      </text>
    </svg>
  );
}