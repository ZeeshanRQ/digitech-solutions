import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { engineeringServices, marketingServices } from "@/lib/services";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Digital marketing, SEO, web design, custom software, QA automation, and WhatsApp AI — Digitech Solutions Lahore.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold">Services</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">
            Full-funnel marketing for Lahore businesses, plus engineering services most agencies don&apos;t offer.
          </p>
          <CtaButton className="mt-6" />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-14">
        <div>
          <SectionHeading title="Digital marketing" />
          <ul className="grid md:grid-cols-2 gap-4">
            {marketingServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="flex flex-col h-full rounded-xl border border-brand-100 p-5 hover:shadow-lg hover:border-accent-300 transition-all bg-white"
                >
                  <h2 className="font-bold text-brand-900">{s.title}</h2>
                  <p className="text-sm text-brand-600 mt-2 flex-1">{s.shortDescription}</p>
                  <span className="text-accent-600 text-sm font-semibold mt-4">Learn more →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading title="Software & automation" description="Our edge over typical Lahore digital shops." />
          <ul className="grid md:grid-cols-2 gap-4">
            {engineeringServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="flex flex-col h-full rounded-xl border border-brand-800 bg-brand-900 text-white p-5 hover:border-accent-400 transition-all"
                >
                  <h2 className="font-bold">{s.title}</h2>
                  <p className="text-sm text-brand-200 mt-2 flex-1">{s.shortDescription}</p>
                  <span className="text-accent-400 text-sm font-semibold mt-4">Learn more →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}