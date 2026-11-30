"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const service = data.get("service");
    const message = data.get("message");

    if (siteConfig.form.provider === "formspree") {
      form.action = siteConfig.form.formspreeEndpoint;
      form.method = "POST";
      form.submit();
      return;
    }

    const subject = encodeURIComponent(`Quote request — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`,
    );
    window.location.href = `mailto:${siteConfig.form.contactEmail}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <p className="text-sm text-brand-600 rounded-lg bg-brand-50 border border-brand-100 p-3">
        Submits via <strong>mailto</strong> by default. To use Formspree, set{" "}
        <code className="text-xs bg-white px-1 rounded">form.provider</code> in{" "}
        <code className="text-xs bg-white px-1 rounded">lib/site-config.ts</code>.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm font-medium text-brand-800">
          Name *
          <input
            required
            name="name"
            className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
          />
        </label>
        <label className="block text-sm font-medium text-brand-800">
          Email *
          <input
            required
            type="email"
            name="email"
            className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
          />
        </label>
      </div>
      <label className="block text-sm font-medium text-brand-800">
        Phone / WhatsApp
        <input
          name="phone"
          className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </label>
      <label className="block text-sm font-medium text-brand-800">
        Service interested in
        <select
          name="service"
          className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
          defaultValue=""
        >
          <option value="">Select…</option>
          <option value="Marketing">Digital marketing</option>
          <option value="Website">Website / e-commerce</option>
          <option value="Software">Custom software / QA</option>
          <option value="Other">Other</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-brand-800">
        Message *
        <textarea
          required
          name="message"
          rows={4}
          className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </label>
      <button
        type="submit"
        className="w-full sm:w-auto rounded-lg bg-accent-500 px-6 py-2.5 font-semibold text-brand-950 hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        Send message
      </button>
      {status === "opened" && (
        <p className="text-sm text-brand-600" role="status">
          Your email client should open with a pre-filled message. If it didn&apos;t, email us at{" "}
          <a className="text-accent-600 underline" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}