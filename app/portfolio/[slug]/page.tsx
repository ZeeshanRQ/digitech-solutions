import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudyBySlug } from "@/lib/case-studies";
import { visibleCaseResults } from "@/lib/case-study-utils";
import { buildMetadata } from "@/lib/metadata";
import { CtaButton } from "@/components/cta-button";
import { caseCovers } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";
import { formatTestimonialAttribution, taaqTestimonial } from "@/lib/testimonials";
import { GlassCard } from "@/components/glass-card";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  const shortTitle =
    slug === "taaq-solutions"
      ? "TAAQ Solutions website"
      : slug === "placeholder-retail-brand"
        ? "Retail brand case study"
        : "SaaS product case study";
  const defaultDesc =
    "Placeholder portfolio entry from Digitech Solutions in Lahore — labelled clearly until a client-approved case study with real metrics is available.";
  const desc =
    study.isPlaceholder
      ? defaultDesc
      : study.summary.length > 158
        ? `${study.summary.slice(0, 155)}…`
        : study.summary;
  return buildMetadata({
    title: shortTitle,
    description: desc,
    path: `/portfolio/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();
  const cover = caseCovers[slug];

  return (
    <>
      {cover && (
        <div className="relative aspect-[21/9] max-h-80 w-full bg-brand-950">
          <SiteImage image={cover} priority fill sizes="100vw" />
          <div className="absolute inset-0 bg-brand-950/50" aria-hidden />
        </div>
      )}
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <Link href="/portfolio" className="text-sm text-accent-300 hover:text-accent-200">
            ← All case studies
          </Link>
          {study.isPlaceholder && (
            <p className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-300 px-2 py-1 rounded">
              Placeholder case study
            </p>
          )}
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold max-w-3xl">{study.title}</h1>
          <p className="mt-2 text-brand-300">
            {study.client} · {study.industry}
          </p>
          {study.url && (
            <a href={study.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-accent-400 hover:underline">
              Visit live site →
            </a>
          )}
        </div>
      </section>
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 prose-custom space-y-8">
        <section>
          <h2 className="text-xl font-bold text-brand-900">Summary</h2>
          <p className="mt-2 text-brand-700 leading-relaxed">{study.summary}</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-brand-900">Problem</h2>
          <p className="mt-2 text-brand-700 leading-relaxed">{study.challenge}</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-brand-900">Solution</h2>
          <p className="mt-2 text-brand-700 leading-relaxed">{study.solution}</p>
        </section>
        {visibleCaseResults(study.results).length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-brand-900">Result</h2>
            <ul className="mt-2 list-disc pl-5 text-brand-700 space-y-1">
              {visibleCaseResults(study.results).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2 className="text-xl font-bold text-brand-900">Services</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {study.services.map((s) => (
              <li key={s} className="text-sm bg-brand-100 text-brand-800 px-3 py-1 rounded-full">
                {s}
              </li>
            ))}
          </ul>
        </section>
        {slug === "taaq-solutions" && (
          <section>
            <h2 className="text-xl font-bold text-brand-900">Client feedback</h2>
            <GlassCard hover={false} className="mt-3 border border-accent-200/60 !bg-white/95 p-6">
              <p className="text-brand-700 italic leading-relaxed">&ldquo;{taaqTestimonial.quote}&rdquo;</p>
              <p className="mt-4 font-medium text-brand-600">{formatTestimonialAttribution(taaqTestimonial)}</p>
              {taaqTestimonial.url && (
                <a
                  href={taaqTestimonial.url}
                  className="mt-2 inline-block text-sm font-semibold text-accent-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {taaqTestimonial.url.replace("https://", "")}
                </a>
              )}
            </GlassCard>
          </section>
        )}
        <CtaButton />
      </article>
    </>
  );
}