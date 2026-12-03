import { siteConfig } from "@/lib/site-config";

/** Schema.org PostalAddress for Organization / LocalBusiness JSON-LD */
export function postalAddressSchema() {
  const {
    streetAddress,
    addressLocality,
    addressRegion,
    postalCode,
    addressCountry,
  } = siteConfig.contact.address;
  return {
    "@type": "PostalAddress" as const,
    streetAddress,
    addressLocality,
    addressRegion,
    postalCode,
    addressCountry,
  };
}
