import { buildMetadata } from "@/lib/metadata";
import { PricingRedirect } from "@/components/pricing-redirect";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Digitech Solutions uses custom quotes, not fixed packages. This page redirects to How we work for engagement models, discovery, and typical project shapes.",
  path: "/pricing",
});

export default function PricingLegacyPage() {
  return <PricingRedirect />;
}