import { CaseStudyPsrCard } from "@/components/case-study-psr-card";
import { caseStudies } from "@/lib/case-studies";

/** Additional case studies on /portfolio (everything except the featured case). */
export function PortfolioMoreCases() {
  const studies = caseStudies.filter((study) => study.slug !== "taaq-solutions");
  if (studies.length === 0) return null;

  return (
    <section className="border-b border-brand-100">
      <div className="section-pad mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">More case studies</p>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          Marketing and software projects we can run for you
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {studies.map((study) => (
            <CaseStudyPsrCard key={study.slug} study={study} />
          ))}
        </ul>
      </div>
    </section>
  );
}
