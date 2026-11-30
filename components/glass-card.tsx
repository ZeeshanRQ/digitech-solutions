import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  dark?: boolean;
};

export function GlassCard({ children, className = "", hover = true, dark = false }: GlassCardProps) {
  const base = dark
    ? "bg-white/5 border-white/10 backdrop-blur-xl"
    : "bg-white/70 border-white/60 backdrop-blur-xl shadow-lg shadow-brand-900/5";
  const hoverCls = hover
    ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-500/10 hover:border-accent-400/40"
    : "";

  return <div className={`rounded-2xl border ${base} ${hoverCls} ${className}`}>{children}</div>;
}