import { buildMetadata } from "@/lib/metadata";
import { EngagementModelsSection } from "@/components/engagement-models-section";
import { CtaButton } from "@/components/cta-button";

export const metadata = buildMetadata({
  title: "How we work with you",
  description:
    "Fixed-scope projects, monthly retainers, and dedicated teams — custom quotes for Lahore and global clients. No fixed price list.",
  path: "/pricing",
});

export default function HowWeWorkPage() {
  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">How we work with you</h1>
          <p className="mt-3 max-w-2xl text-brand-200">
            We scope every engagement after a short discovery call or WhatsApp thread. There is no public price list — you get a
            custom quote that matches your brief.
          </p>
        </div>
      </section>
      <EngagementModelsSection />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 text-center sm:px-6">
        <p className="text-brand-600">Questions about which model fits? We&apos;ll help you choose.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <CtaButton href="/contact" variant="primary">
            Get a custom quote
          </CtaButton>
          <CtaButton variant="whatsapp" />
        </div>
      </section>
    </>
  );
}