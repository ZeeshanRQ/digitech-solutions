import type { NewsTopic } from "@/lib/news-topic";
import { Bot, Globe, Megaphone, Search, Share2, Sparkles } from "lucide-react";

const TOPIC_META: Record<
  NewsTopic,
  { label: string; Icon: typeof Search; from: string; to: string }
> = {
  seo: { label: "SEO", Icon: Search, from: "#0f2940", to: "#0891b2" },
  social: { label: "Social", Icon: Share2, from: "#0f2940", to: "#06b6d4" },
  google: { label: "Google", Icon: Globe, from: "#0f2940", to: "#2563eb" },
  ai: { label: "AI", Icon: Bot, from: "#0f2940", to: "#22d3ee" },
  web: { label: "Web", Icon: Sparkles, from: "#0f2940", to: "#164e63" },
  marketing: { label: "Marketing", Icon: Megaphone, from: "#0f2940", to: "#0e7490" },
};

type IndustryNewsFallbackArtProps = {
  topic: NewsTopic;
  className?: string;
};

export function IndustryNewsFallbackArt({ topic, className = "" }: IndustryNewsFallbackArtProps) {
  const meta = TOPIC_META[topic] ?? TOPIC_META.marketing;
  const { Icon, from, to, label } = meta;

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-brand-950 ${className}`}
      aria-hidden
    >
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 400 225">
        <defs>
          <linearGradient id={`news-grad-${topic}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="400" height="225" fill={`url(#news-grad-${topic})`} />
        <circle cx="320" cy="40" r="80" fill="rgba(34,211,238,0.12)" />
        <circle cx="60" cy="200" r="60" fill="rgba(37,99,235,0.15)" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-sm">
          <Icon className="h-6 w-6 text-cyan-200" strokeWidth={2} aria-hidden />
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-100/90">{label}</span>
      </div>
    </div>
  );
}