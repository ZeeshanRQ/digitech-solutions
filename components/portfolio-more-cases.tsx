import { caseStudies } from "@/lib/case-studies";
import { CaseStudyPsrCard } from "@/components/case-study-psr-card";

/** Additional case studies on /portfolio (everything except the featured TAAQ study). */
export function PortfolioMoreCases() {
  const studies = caseStudies.filter((c) => c.slug !== "taaq-solutions");
  if (studies.length === 0) return null;
  return (
    <section className="border-b border-brand-100">
      <div className="section-pad mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">More case studies</p>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          Websites, software, AI and QA
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-600 sm:text-base">
          Each card is a short summary. Open the case study for the problem, the approach, the stack and the outcome.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {studies.map((s) => (
            <CaseStudyPsrCard key={s.slug} study={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}
