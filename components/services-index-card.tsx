import Link from "next/link";
import { Layers } from "lucide-react";
import type { ServiceDetail } from "@/lib/types";
import { serviceIconBySlug } from "@/lib/service-icons";
import { serviceHubImages } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";

type ServicesIndexCardProps = {
  service: ServiceDetail;
};

export function ServicesIndexCard({ service }: ServicesIndexCardProps) {
  const Icon = serviceIconBySlug[service.slug] ?? Layers;
  const bullets = service.includes.slice(0, 3);
  const thumb = serviceHubImages[service.slug];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-200/60 hover:shadow-lg hover:shadow-accent-500/10"
    >
      {thumb ? (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-brand-100">
          <SiteImage
            image={thumb}
            fill
            sizes="(max-width: 768px) 100vw, 360px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400/25 via-accent-500/15 to-brand-100 text-accent-700 ring-1 ring-accent-400/25 transition group-hover:scale-105">
          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
        </div>
        <h3 className="font-display mt-4 text-lg font-bold text-brand-900">{service.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-600">{service.shortDescription}</p>
        <ul className="mt-4 flex-1 space-y-1.5 text-sm text-brand-700">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2 leading-snug">
              <span className="mt-0.5 text-accent-600" aria-hidden>
                ·
              </span>
              <span className="line-clamp-2">{b}</span>
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-600 transition-all group-hover:gap-2">
          Learn more
          <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}