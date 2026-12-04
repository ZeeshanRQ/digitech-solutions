"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { services } from "@/lib/services";
import { budgetRangeOptions } from "@/lib/contact-content";
import { engagementModels } from "@/lib/engagement-models";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "opened" | "whatsapp">("idle");
  const searchParams = useSearchParams();
  const engagementId = searchParams.get("engagement");
  const engagement = useMemo(
    () => engagementModels.find((m) => m.id === engagementId),
    [engagementId],
  );
  const defaultMessage = engagement
    ? `I'm interested in the ${engagement.title} engagement model.\n\n`
    : "";

  const buildMessage = (data: FormData) => {
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const service = data.get("service");
    const budget = data.get("budget");
    const engagementModel = data.get("engagement");
    const message = data.get("message");
    const engagementLine = engagementModel ? `Engagement model: ${engagementModel}\n` : "";
    return `Name: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\n${engagementLine}Service: ${service}\nBudget: ${budget}\n\n${message}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const key = siteConfig.form.web3formsKey;

    if (key) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: key,
            subject: "Your enquiry with Digitech Solutions",
            from_name: "Digitech Solutions",
            name: data.get("name"),
            email: data.get("email"),
            replyto: data.get("email"),
            phone: data.get("phone"),
            service: data.get("service"),
            budget: data.get("budget"),
            engagement: data.get("engagement") ?? "",
            message: data.get("message"),
            botcheck: data.get("botcheck") ?? "",
          }),
        });
        const json = await res.json();
        if (json.success) {
          form.reset();
          setStatus("sent");
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent(`Quote request — ${data.get("name")}`);
    const body = encodeURIComponent(buildMessage(data));
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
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
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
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
      {engagement ? (
        <input type="hidden" name="engagement" value={engagement.title} />
      ) : null}
      <label className="block text-sm font-medium text-brand-800">
        Message *
        <textarea
          required
          name="message"
          rows={5}
          defaultValue={defaultMessage}
          key={engagementId ?? "default"}
          className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="submit"
          className="rounded-xl bg-accent-500 px-6 py-2.5 font-semibold text-brand-950 hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <button
          type="button"
          onClick={handleWhatsApp}
          className="rounded-xl bg-[#25D366] px-6 py-2.5 font-semibold text-[#0b3d2e] hover:bg-[#1fb855] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          Open in WhatsApp
        </button>
      </div>
      {status === "sent" ? (
        <p className="text-sm font-medium text-green-700" role="status">
          Thank you! Your message has been sent. We&apos;ll get back to you shortly, usually within a few hours.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-600" role="status">
          Sorry, the message couldn&apos;t be sent. Please try again, or message us on WhatsApp at {siteConfig.contact.phone}.
        </p>
      ) : null}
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