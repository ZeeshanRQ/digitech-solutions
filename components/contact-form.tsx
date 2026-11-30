"use client";

import { useState } from "react";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { services } from "@/lib/services";
import { budgetRangeOptions } from "@/lib/contact-content";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "opened" | "whatsapp">("idle");

  const buildMessage = (data: FormData) => {
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const service = data.get("service");
    const budget = data.get("budget");
    const message = data.get("message");
    return `Name: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nService: ${service}\nBudget: ${budget}\n\n${message}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (siteConfig.form.provider === "formspree") {
      form.action = siteConfig.form.formspreeEndpoint;
      form.method = "POST";
      form.submit();
      return;
    }

    const subject = encodeURIComponent(`Quote request — ${data.get("name")}`);
    const body = encodeURIComponent(buildMessage(data));
    window.location.href = `mailto:${siteConfig.form.contactEmail}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  const handleWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form?.reportValidity()) return;
    const data = new FormData(form);
    const text = `Hi Digitech Solutions — project enquiry:\n\n${buildMessage(data)}`;
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setStatus("whatsapp");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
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
          <option value="">Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-brand-800">
        Budget range (optional)
        <select
          name="budget"
          className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
          defaultValue="Not sure yet"
        >
          {budgetRangeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-brand-800">
        Message *
        <textarea
          required
          name="message"
          rows={5}
          className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="submit"
          className="rounded-xl bg-accent-500 px-6 py-2.5 font-semibold text-brand-950 hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
        >
          Send via email
        </button>
        <button
          type="button"
          onClick={handleWhatsApp}
          className="rounded-xl bg-[#25D366] px-6 py-2.5 font-semibold text-white hover:bg-[#1fb855] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          Open in WhatsApp
        </button>
      </div>
      {status === "opened" ? (
        <p className="text-sm text-brand-600" role="status">
          Your email client should open with a pre-filled message. If it didn&apos;t, email{" "}
          <a className="text-accent-600 underline" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          .
        </p>
      ) : null}
      {status === "whatsapp" ? (
        <p className="text-sm text-brand-600" role="status">
          WhatsApp should open with your message. You can also message us at {siteConfig.contact.phone}.
        </p>
      ) : null}
    </form>
  );
}