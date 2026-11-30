"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function LegacyBlogRedirect({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [href, router]);
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center text-brand-600">
      <p>
        This article moved. Redirecting to{" "}
        <a href={href} className="font-semibold text-accent-600 underline">
          the 2026 edition
        </a>
        …
      </p>
    </main>
  );
}