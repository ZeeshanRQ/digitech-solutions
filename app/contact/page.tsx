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
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Contact Digitech Solutions",
  description:
    "Contact Digitech Solutions in Lahore — WhatsApp or phone +92 324 4495957, email, and a project form for marketing and software quotes.",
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
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
        ]}
      />
      <ContactPageContent />
    </>
  );
}