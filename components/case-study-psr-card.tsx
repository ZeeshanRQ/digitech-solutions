import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { visibleCaseResults } from "@/lib/case-study-utils";
import { caseCovers } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";

type CaseStudyPsrCardProps = {
  study: CaseStudy;
};

export function CaseStudyPsrCard({ study }: CaseStudyPsrCardProps) {
  const cover = caseCovers[study.slug];
  const results = visibleCaseResults(study.results);

  return (
    <li
      className={`overflow-hidden rounded-2xl border ${
        study.isPlaceholder ? "border-dashed border-amber-400 bg-amber-50/50" : "border-brand-100 bg-white"
      }`}
    >
      {cover && (
        <Link href={`/portfolio/${study.slug}`} className="relative block aspect-[16/7] w-full overflow-hidden">
          <SiteImage
            image={cover}
            fill
            sizes="(max-width: 768px) 100vw, 1152px"
            className="transition-transform duration-500 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 to-transparent" aria-hidden />
        </Link>
      )}
      <div className="p-6 sm:p-8">
        {study.isPlaceholder && (
          <span className="mb-3 inline-block rounded bg-amber-200 px-2 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            Placeholder
          </span>
        )}
        <h2 className="font-display text-xl font-bold text-brand-900">{study.title}</h2>
        <p className="mt-1 text-sm text-brand-500">
          {study.client} · {study.industry}
        </p>
        <dl className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-accent-700">Problem</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-brand-700">{study.challenge}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-accent-700">Solution</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-brand-700">{study.solution}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-accent-700">Result</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-brand-700">
              {results.length > 0 ? (
                <ul className="space-y-1.5">
                  {results.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-accent-600" aria-hidden>
                        ✓
                      </span>
                      {r}
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-brand-500 italic">Outcomes documented on the case study page.</span>
              )}
            </dd>
          </div>
        </dl>
        <Link href={`/portfolio/${study.slug}`} className="mt-5 inline-block font-semibold text-accent-600 hover:underline">
          Read case study →
        </Link>
      </div>
    </li>
  );
}