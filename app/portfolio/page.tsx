import { buildMetadata } from "@/lib/metadata";
import { caseStudies } from "@/lib/case-studies";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";
import { CaseStudyPsrCard } from "@/components/case-study-psr-card";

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
          {caseStudies.map((study) => (
            <CaseStudyPsrCard key={study.slug} study={study} />
          ))}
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