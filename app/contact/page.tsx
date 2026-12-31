import { buildMetadata } from "@/lib/metadata";
import { ContactPageContent } from "@/components/contact-page-content";
import { JsonLd } from "@/components/json-ld";
import { buildContactPageJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/json-ld";
import { contactFaqs } from "@/lib/contact-content";
import { absoluteUrl } from "@/lib/site-url";

export const metadata = buildMetadata({
  title: "Contact Digitech for a Quote",
  description:
    "WhatsApp, call or email Digitech Solutions in Lahore for a web, AI or marketing quote. We reply with next steps after a short discovery chat.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          buildContactPageJsonLd(),
          faqJsonLd(contactFaqs),
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Contact", url: absoluteUrl("/contact") },
          ]),
        ]}
      />
      <ContactPageContent />
    </>
  );
}