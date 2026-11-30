"use client";

import { useEffect } from "react";
import Link from "next/link";

export function PricingRedirect() {
  useEffect(() => {
    window.location.replace("/how-we-work/");
  }, []);

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="text-brand-700">This page has moved.</p>
      <Link href="/how-we-work" className="mt-4 inline-block font-semibold text-accent-600 hover:underline">
        Go to How we work →
      </Link>
    </div>
  );
}