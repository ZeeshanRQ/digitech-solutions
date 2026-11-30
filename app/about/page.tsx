import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Engineer-founded digital marketing and software agency in Lahore — Digitech Solutions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold">About Digitech Solutions</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">
            A Lahore team that speaks both growth marketing and production engineering.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 space-y-10">
        <SectionHeading title={siteConfig.founder.title} />
        <p className="text-lg text-brand-700 leading-relaxed">{siteConfig.founder.bio}</p>
        <div>
          <h2 className="text-xl font-bold text-brand-900">What we believe</h2>
          <ul className="mt-4 space-y-3 text-brand-700">
            <li>
              <strong className="text-brand-900">Speed matters:</strong> Lightweight sites outperform bloated WordPress
              themes for SEO and conversion.
            </li>
            <li>
              <strong className="text-brand-900">Honesty over hype:</strong> We label placeholder pricing and testimonials
              until you approve real numbers and quotes.
            </li>
            <li>
              <strong className="text-brand-900">WhatsApp is the channel:</strong> Lahore buyers expect fast replies — we
              build flows and sites around that behavior.
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-brand-900">Tooling we know</h2>
          <p className="mt-2 text-brand-700">
            Selenium, Playwright, Postman, Python, Node.js, SQL, Meta & Google Ads, Next.js, and modern static stacks.
          </p>
        </div>
        <CtaButton />
      </section>
    </>
  );
}