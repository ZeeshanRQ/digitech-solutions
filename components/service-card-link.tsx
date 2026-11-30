import Link from "next/link";
import type { ServiceDetail } from "@/lib/types";
import { serviceIconBySlug } from "@/lib/service-icons";
import { serviceImages } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";
import { Layers } from "lucide-react";

type ServiceCardLinkProps = {
  service: ServiceDetail;
  variant?: "light" | "dark";
  index?: number;
  /** Global display number e.g. 01 on homepage grid */
  displayNumber?: number;
  /** Show Marketing / Engineering pill */
  categoryLabel?: string;
  lineClamp?: boolean;
};

export function ServiceCardLink({
  service,
  variant = "light",
  index = 0,
  displayNumber,
  categoryLabel,
  lineClamp = false,
}: ServiceCardLinkProps) {
  const Icon = serviceIconBySlug[service.slug] ?? Layers;
  const thumb = serviceImages[service.slug];
  const isDark = variant === "dark";

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group glass-card-interactive relative flex h-full flex-col overflow-hidden ${
        isDark ? "bg-brand-900/80 text-white border-brand-700/50" : "bg-white/80 text-brand-900 border-brand-100/80"
      }`}
    >
      {thumb ? (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-brand-100">
          <SiteImage
            image={thumb}
            fill
            sizes="(max-width: 640px) 100vw, 280px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className={`absolute inset-0 ${
              isDark ? "bg-gradient-to-t from-brand-950 via-brand-950/20 to-transparent" : "bg-gradient-to-t from-white/80 via-transparent to-transparent"
            }`}
            aria-hidden
          />
        </div>
      ) : (
        <div className="aspect-[16/10] w-full shrink-0 bg-brand-100" aria-hidden />
      )}
      <ServiceCardBody
        service={service}
        Icon={Icon}
        isDark={isDark}
        index={index}
        displayNumber={displayNumber}
        categoryLabel={categoryLabel}
        lineClamp={lineClamp}
      />
    </Link>
  );
}

function ServiceCardBody({
  service,
  Icon,
  isDark,
  index,
  displayNumber,
  categoryLabel,
  lineClamp,
}: {
  service: ServiceDetail;
  Icon: typeof Layers;
  isDark: boolean;
  index: number;
  displayNumber?: number;
  categoryLabel?: string;
  lineClamp?: boolean;
}) {
  const num = displayNumber ?? index + 1;
  return (
    <div className="relative flex min-h-[11.5rem] flex-1 flex-col p-5 sm:p-6">
      <div className="mb-3 flex items-start justify-between gap-2">
        <ServiceCardIcon Icon={Icon} isDark={isDark} />
        <span className={`font-mono text-xs font-bold ${isDark ? "text-brand-600" : "text-brand-300"}`} aria-hidden>
          {String(num).padStart(2, "0")}
        </span>
      </div>
      {categoryLabel ? (
        <span className="mb-2 w-fit rounded-full bg-accent-100/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-800">
          {categoryLabel}
        </span>
      ) : null}
      <h3 className={`font-display text-base font-bold tracking-tight ${isDark ? "text-white" : "text-brand-900"}`}>
        {service.title}
      </h3>
      <p
        className={`mt-2 flex-1 text-sm leading-relaxed ${lineClamp ? "line-clamp-4" : ""} ${
          isDark ? "text-brand-200" : "text-brand-600"
        }`}
      >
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
    </div>
  );
}

function ServiceCardIcon({ Icon, isDark }: { Icon: typeof Layers; isDark: boolean }) {
  return (
    <div
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
        isDark
          ? "bg-accent-500/15 text-accent-300 ring-1 ring-accent-400/30"
          : "bg-gradient-to-br from-accent-400/20 to-brand-100 text-accent-600 ring-1 ring-accent-500/20"
      } transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
    >
      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
    </div>
  );
}