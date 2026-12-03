import { buildMetadata } from "@/lib/metadata";
import { ContactPageContent } from "@/components/contact-page-content";
import { JsonLd } from "@/components/json-ld";
import {
  buildContactPageJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  localBusinessJsonLd,
} from "@/lib/json-ld";
import { contactFaqs } from "@/lib/contact-content";
import { absoluteUrl } from "@/lib/site-url";

export const metadata = buildMetadata({
  title: "Contact Digitech Solutions",
  description:
    "Contact Digitech Solutions — WhatsApp or phone +92 324 4495957, email, and a project form for web, marketing and AI quotes.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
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