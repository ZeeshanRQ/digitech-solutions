import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudyBySlug } from "@/lib/case-studies";
import { services } from "@/lib/services";
import { visibleCaseResults } from "@/lib/case-study-utils";
import { buildMetadata } from "@/lib/metadata";
import { CtaButton } from "@/components/cta-button";
import { caseStudyPortfolioCovers } from "@/lib/portfolio-images";
import { SiteImage } from "@/components/ui/site-image";
import Image from "next/image";
import { formatTestimonialAttribution, taaqTestimonial } from "@/lib/testimonials";
import { GlassCard } from "@/components/glass-card";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  const shortTitle = study.shortTitle ?? (slug === "taaq-solutions" ? "TAAQ Solutions website" : study.title);
  const desc =
    study.metaDescription ??
    (study.summary.length > 158 ? `${study.summary.slice(0, 155)}…` : study.summary);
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
  const cover = caseStudyPortfolioCovers[slug];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Portfolio", url: absoluteUrl("/portfolio") },
          { name: study.title, url: absoluteUrl(`/portfolio/${slug}`) },
        ])}
      />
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
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold max-w-3xl">{study.title}</h1>
          <p className="mt-2 text-brand-300">
            {study.client} · {study.industry}
          </p>
          {study.url && (
            <a href={study.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-accent-400 hover:underline">
              Visit live site →
            </a>
          )}
          {study.sourceUrl && (
            <a href={study.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-accent-400 hover:underline">
              {study.sourceLabel ?? "View source"} →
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
        {study.gallery && study.gallery.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-2">
            {study.gallery.map((g) => (
              <li key={g.src}>
                <figure>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-brand-100 shadow-md shadow-brand-900/5">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-brand-600">{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
        {study.approach && study.approach.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-brand-900">How we approached it</h2>
            <ol className="mt-4 space-y-4">
              {study.approach.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-sm font-bold text-accent-600 ring-1 ring-accent-400/30"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-brand-900">{step.title}</h3>
                    <p className="mt-1 text-brand-700 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {study.deliverables && study.deliverables.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-brand-900">What we delivered</h2>
            <ul className="mt-2 list-disc pl-5 text-brand-700 space-y-1">
              {study.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        )}
        {(study.outcome || visibleCaseResults(study.results).length > 0) && (
          <section>
            <h2 className="text-xl font-bold text-brand-900">{study.outcome ? "Outcome" : "Result"}</h2>
            {study.outcome && <p className="mt-2 text-brand-700 leading-relaxed">{study.outcome}</p>}
            {visibleCaseResults(study.results).length > 0 && (
              <ul className="mt-3 list-disc pl-5 text-brand-700 space-y-1">
                {visibleCaseResults(study.results).map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            )}
          </section>
        )}
        {study.tools && study.tools.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-brand-900">Channels and tools</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {study.tools.map((t) => (
                <li key={t} className="text-sm border border-brand-200 bg-white text-brand-800 px-3 py-1 rounded-full">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2 className="text-xl font-bold text-brand-900">Services</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {study.services.map((s) => {
              const service = services.find((item) => item.title === s);
              return (
                <li key={s} className="text-sm bg-brand-100 text-brand-800 px-3 py-1 rounded-full">
                  {service ? (
                    <Link href={`/services/${service.slug}/`} className="hover:underline">
                      {s}
                    </Link>
                  ) : (
                    s
                  )}
                </li>
              );
            })}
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
                  className="mt-1 -mb-1 inline-block py-1 text-sm font-semibold text-accent-600 hover:underline"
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