import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { CtaButton } from "@/components/cta-button";

export const metadata = buildMetadata({
  title: "Page not found",
  description:
    "This page is not on Digitech Solutions. Return to our Lahore marketing and software homepage or contact us on WhatsApp for help.",
  path: "/404",
});

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 text-center">
      <p className="text-accent-600 font-semibold">404</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-900">Page not found</h1>
      <p className="mt-3 text-brand-600 max-w-md mx-auto">
        The page you’re looking for doesn’t exist or has moved. Try the homepage or contact us on WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50"
        >
          Go home
        </Link>
        <CtaButton />
      </div>
    </section>
  );
}