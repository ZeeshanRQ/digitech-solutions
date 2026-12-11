import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { caseStudyPortfolioCovers } from "@/lib/portfolio-images";
import { SiteImage } from "@/components/ui/site-image";

type CaseStudyPsrCardProps = {
  study: CaseStudy;
};

/** Listing card for a case study: cover, title, short summary, key tools. */
export function CaseStudyPsrCard({ study }: CaseStudyPsrCardProps) {
  const cover = caseStudyPortfolioCovers[study.slug];
  const href = `/portfolio/${study.slug}`;
  const tools = (study.tools ?? []).slice(0, 5);

  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-md shadow-brand-900/5">
      {cover && (
        <Link href={href} className="relative block aspect-[16/10] w-full overflow-hidden" tabIndex={-1} aria-hidden>
          <SiteImage
            image={cover}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="transition-transform duration-500 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 to-transparent" aria-hidden />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-700">{study.industry}</p>
        <h3 className="font-display mt-2 text-xl font-bold text-brand-900">
          <Link href={href} className="hover:text-accent-700">
            {study.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-brand-500">{study.client}</p>
        <p className="mt-3 text-sm leading-relaxed text-brand-700">{study.cardSummary}</p>
        {tools.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Key tools">
            {tools.map((t) => (
              <li key={t} className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                {t}
              </li>
            ))}
          </ul>
        )}
        <Link
          href={href}
          className="mt-auto inline-block pt-5 font-semibold text-accent-600 hover:underline"
          aria-label={`Read case study: ${study.title}`}
        >
          Read case study →
        </Link>
      </div>
    </li>
  );
}
