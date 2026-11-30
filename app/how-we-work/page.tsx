import { buildMetadata } from "@/lib/metadata";
import { faqJsonLd } from "@/lib/json-ld";
import { JsonLd } from "@/components/json-ld";
import { HowWeWorkHero } from "@/components/how-we-work-hero";
import { HowWeWorkEngagement } from "@/components/how-we-work-engagement";
import { HowWeWorkProcess } from "@/components/how-we-work-process";
import { HowWeWorkExpectations } from "@/components/how-we-work-expectations";
import { FaqSection } from "@/components/faq-section";
import { howWeWorkFaqs } from "@/lib/how-we-work-content";

export const metadata = buildMetadata({
  title: "How we work with you",
  description:
    "Engagement models, process, and expectations — custom quotes for marketing and software in Lahore, Pakistan, and worldwide. No fixed price list.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd data={[faqJsonLd(howWeWorkFaqs)]} />
      <HowWeWorkHero />
      <HowWeWorkEngagement />
      <HowWeWorkProcess />
      <HowWeWorkExpectations />
      <section className="border-t border-brand-100 bg-white">
        <FaqSection subject="working together" items={howWeWorkFaqs} id="how-we-work-faq" />
      </section>
    </>
  );
}