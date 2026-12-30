import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-url";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/json-ld";
import { JsonLd } from "@/components/json-ld";
import { HowWeWorkHero } from "@/components/how-we-work-hero";
import { HowWeWorkEngagement } from "@/components/how-we-work-engagement";
import { HowWeWorkPricing } from "@/components/how-we-work-pricing";
import { HowWeWorkProcess } from "@/components/how-we-work-process";
import { HowWeWorkExpectations } from "@/components/how-we-work-expectations";
import { FaqSection } from "@/components/faq-section";
import { howWeWorkFaqs } from "@/lib/how-we-work-content";

export const metadata = buildMetadata({
  title: "How we work with you",
  description:
    "How Digitech Solutions scopes web, marketing and AI work: hourly rates from $25/hr, projects from $1,000, and a final quote after a call.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd data={[faqJsonLd(howWeWorkFaqs), breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "How we work", url: absoluteUrl("/how-we-work") },
          ])]} />
      <HowWeWorkHero />
      <HowWeWorkPricing />
      <HowWeWorkEngagement />
      <section className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm leading-relaxed text-brand-700 sm:px-6 sm:text-base">
          Need extra engineering capacity? See how to{" "}
          <Link href="/services/hire-developers/" className="font-semibold text-accent-700 hover:underline">
            hire dedicated developers
          </Link>
          . UK companies can read{" "}
          <Link href="/uk/" className="font-semibold text-accent-700 hover:underline">
            how we work with UK businesses
          </Link>
          , including morning overlap and quotes in GBP. Or start a{" "}
          <Link href="/services/nextjs-development/" className="font-semibold text-accent-700 hover:underline">
            Next.js development
          </Link>{" "}
          project.
        </div>
      </section>
      <HowWeWorkProcess />
      <HowWeWorkExpectations />
      <section className="border-t border-brand-100 bg-white">
        <FaqSection subject="working together" items={howWeWorkFaqs} id="how-we-work-faq" />
      </section>
    </>
  );
}