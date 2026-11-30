import { buildMetadata } from "@/lib/metadata";
import { PricingRedirect } from "@/components/pricing-redirect";

export const metadata = buildMetadata({
  title: "How we work with you",
  description: "Redirecting to How we work — engagement models and custom quotes from Digitech Solutions.",
  path: "/pricing",
});

export default function PricingLegacyPage() {
  return <PricingRedirect />;
}