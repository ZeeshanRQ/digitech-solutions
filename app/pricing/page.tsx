import { buildMetadata } from "@/lib/metadata";
import { marketingPackages, websitePackages } from "@/lib/pricing";
import { SectionHeading } from "@/components/section-heading";
import { PricingGrid } from "@/components/pricing-grid";
import { CtaButton } from "@/components/cta-button";

export const metadata = buildMetadata({
  title: "Pricing & Packages",
  description: "Marketing and website package starting prices in PKR — Digitech Solutions Lahore.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold">Pricing</h1>
          <p className="mt-3 text-brand-200 max-w-2xl">
            Transparent starting points in PKR. All figures below are <strong>placeholders</strong> — final quotes follow
            discovery.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-16">
        <div>
          <SectionHeading title="Digital marketing packages" description="Monthly retainers — ad spend billed separately." />
          <PricingGrid tiers={marketingPackages} />
        </div>
        <div>
          <SectionHeading title="Website & e-commerce packages" description="One-time project fees unless noted." />
          <PricingGrid tiers={websitePackages} />
        </div>
        <div className="text-center border-t border-brand-100 pt-10">
          <p className="text-brand-600 mb-4">Need a custom scope? Engineering projects are quoted after a technical discovery call.</p>
          <CtaButton />
        </div>
      </section>
    </>
  );
}