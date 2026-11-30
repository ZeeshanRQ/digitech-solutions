import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { caseStudies } from "@/lib/case-studies";
import { caseCovers } from "@/lib/media";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";
import { SiteImage } from "@/components/ui/site-image";

export const metadata = buildMetadata({
  title: "Portfolio & Case Studies",
  description: "Web and marketing work from Digitech Solutions — including TAAQ Solutions Lahore.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Case studies</h1>
          <p className="mt-3 max-w-2xl text-brand-200">Real projects and labelled placeholders — we never invent client names.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ul className="space-y-10">
          {caseStudies.map((study) => {
            const cover = caseCovers[study.slug];
            return (
              <li
                key={study.slug}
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
                  <p className="mt-3 text-brand-700">{study.summary}</p>
                  <Link
                    href={`/portfolio/${study.slug}`}
                    className="mt-4 inline-block font-semibold text-accent-600 hover:underline"
                  >
                    Read case study →
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-14 border-t border-brand-100 pt-10 text-center">
          <SectionHeading
            title="Start your project"
            description="Share your brief — we'll suggest the right marketing or engineering track."
            align="center"
          />
          <CtaButton />
        </div>
      </section>
    </>
  );
}