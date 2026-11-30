import Link from "next/link";
import type { ServiceDetail } from "@/lib/types";
import { serviceIconBySlug } from "@/lib/service-icons";
import { Layers } from "lucide-react";

type ServiceCardLinkProps = {
  service: ServiceDetail;
  variant?: "light" | "dark";
  index?: number;
};

export function ServiceCardLink({ service, variant = "light", index = 0 }: ServiceCardLinkProps) {
  const Icon = serviceIconBySlug[service.slug] ?? Layers;
  const isDark = variant === "dark";

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group glass-card-interactive relative flex h-full flex-col overflow-hidden p-5 sm:p-6 ${
        isDark
          ? "bg-brand-900/80 text-white border-brand-700/50"
          : "bg-white/80 text-brand-900 border-brand-100/80"
      }`}
    >
      <span
        className={`absolute right-4 top-4 font-mono text-xs font-bold ${
          isDark ? "text-brand-600" : "text-brand-200"
        }`}
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div
        className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
          isDark
            ? "bg-accent-500/15 text-accent-300 ring-1 ring-accent-400/30"
            : "bg-gradient-to-br from-accent-400/20 to-brand-100 text-accent-600 ring-1 ring-accent-500/20"
        } transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
      >
        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
      </div>
      <h3 className={`font-display text-base font-bold tracking-tight ${isDark ? "text-white" : "text-brand-900"}`}>
        {service.title}
      </h3>
      <p className={`mt-2 flex-1 text-sm leading-relaxed ${isDark ? "text-brand-200" : "text-brand-600"}`}>
        {service.shortDescription}
      </p>
      <span
        className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold ${
          isDark ? "text-accent-300" : "text-accent-600"
        } group-hover:gap-2 transition-all`}
      >
        Learn more
        <span aria-hidden>→</span>
      </span>
    </Link>
  );
}