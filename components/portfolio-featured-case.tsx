import { caseStudies } from "@/lib/case-studies";
import { HomeFeaturedCaseStudy } from "@/components/home-featured-case-study";

/** Featured client case at top of /portfolio */
export function PortfolioFeaturedCase() {
  const study = caseStudies.find((c) => c.slug === "taaq-solutions");
  if (!study) return null;
  return (
    <div className="border-b border-brand-100">
      <p className="mx-auto max-w-6xl px-4 pt-10 text-xs font-bold uppercase tracking-widest text-accent-600 sm:px-6">
        Featured client case study
      </p>
      <HomeFeaturedCaseStudy study={{ ...study, summary: study.cardSummary }} />
    </div>
  );
}