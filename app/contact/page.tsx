import { buildMetadata } from "@/lib/metadata";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { ContactForm } from "@/components/contact-form";
import { CtaButton } from "@/components/cta-button";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Contact Digitech Solutions in Lahore — form, phone, email, and WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const mapUrl = siteConfig.contact.mapEmbedUrl;

  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold">Contact</h1>
          <p className="mt-3 text-brand-200">Fastest reply on WhatsApp. Form and email work too.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-bold text-brand-900">Send a message</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-brand-900">Direct</h2>
            <ul className="mt-4 space-y-2 text-brand-700">
              <li>
                Phone:{" "}
                <a className="text-accent-600 hover:underline" href={siteConfig.contact.phoneHref}>
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                Email:{" "}
                <a className="text-accent-600 hover:underline" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>Address: {siteConfig.contact.address.full}</li>
            </ul>
            <CtaButton variant="whatsapp" className="mt-4" />
            <a href={whatsappUrl()} className="sr-only">
              WhatsApp {siteConfig.contact.whatsapp.display}
            </a>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-900">Map</h2>
            {mapUrl ? (
              <iframe
                title="Office location"
                src={mapUrl}
                className="mt-4 w-full h-64 rounded-xl border border-brand-100"
                loading="lazy"
              />
            ) : (
              <div
                className="mt-4 w-full h-64 rounded-xl border border-dashed border-brand-300 bg-brand-50 flex items-center justify-center text-sm text-brand-500 p-4 text-center"
                role="img"
                aria-label="Map placeholder"
              >
                MAP PLACEHOLDER — Add contact.mapEmbedUrl in lib/site-config.ts
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}