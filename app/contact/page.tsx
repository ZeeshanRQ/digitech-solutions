import { buildMetadata } from "@/lib/metadata";
import { ContactPageContent } from "@/components/contact-page-content";

export const metadata = buildMetadata({
  title: "Contact Digitech Solutions",
  description:
    "Contact Digitech Solutions in Lahore — WhatsApp, phone +92 324 4495957, email, and project form.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageContent />;
}