import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { caseStudies } from "@/lib/case-studies";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";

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
          <h1 className="text-3xl sm:text-4xl font-bold">Case studies</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">Real projects and labelled placeholders — we never invent client names.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ul className="space-y-8">
          {caseStudies.map((study) => (
            <li
              key={study.slug}
              className={`rounded-2xl border p-6 sm:p-8 ${
                study.isPlaceholder ? "border-dashed border-amber-400 bg-amber-50/50" : "border-brand-100 bg-white"
              }`}
            >
              {study.isPlaceholder && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200 px-2 py-1 rounded mb-3">
                  Placeholder
                </span>
              )}
              <h2 className="text-xl font-bold text-brand-900">{study.title}</h2>
              <p className="text-sm text-brand-500 mt-1">
                {study.client} · {study.industry}
              </p>
              <p className="mt-3 text-brand-700">{study.summary}</p>
              <Link
                href={`/portfolio/${study.slug}`}
                className="inline-block mt-4 text-accent-600 font-semibold hover:underline"
              >
                Read case study →
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-14 text-center border-t border-brand-100 pt-10">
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