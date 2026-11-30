import type { PortfolioCategory } from "@/lib/github-portfolio";
import { Code2, Globe, Server, Terminal } from "lucide-react";

type GithubProjectCoverProps = {
  category: PortfolioCategory;
  title: string;
};

const styles: Record<PortfolioCategory, { gradient: string; Icon: typeof Code2 }> = {
  "Web app": {
    gradient: "from-brand-800 via-brand-900 to-accent-950",
    Icon: Globe,
  },
  "QA automation": {
    gradient: "from-slate-800 via-brand-950 to-emerald-950",
    Icon: Terminal,
  },
  "API & backend": {
    gradient: "from-indigo-950 via-brand-900 to-accent-900",
    Icon: Server,
  },
  Automation: {
    gradient: "from-brand-900 via-slate-900 to-cyan-950",
    Icon: Code2,
  },
};

export function GithubProjectCover({ category, title }: GithubProjectCoverProps) {
  const { gradient, Icon } = styles[category];
  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${gradient}`}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 11px, rgba(34,211,238,0.08) 11px, rgba(34,211,238,0.08) 12px)",
        }}
      />
      <div className="absolute left-4 top-4 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-red-400/80" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
      </div>
      <p className="absolute left-4 right-4 top-10 font-mono text-[10px] leading-relaxed text-accent-200/90 sm:text-xs">
        <span className="text-accent-400">$</span> digitech build --{category.toLowerCase().replace(/\s+/g, "-")}
        <br />
        <span className="text-brand-300">→ {title.slice(0, 42)}
        {title.length > 42 ? "…" : ""}</span>
      </p>
      <Icon className="absolute bottom-4 right-4 h-10 w-10 text-white/20 sm:h-12 sm:w-12" strokeWidth={1.25} />
    </div>
  );
}