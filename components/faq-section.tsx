"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { ServiceFAQ } from "@/lib/types";
import { CtaButton } from "@/components/cta-button";

type FaqSectionProps = {
  subject: string;
  /** Overrides default “Questions about {subject}” heading */
  title?: string;
  intro?: string;
  items: ServiceFAQ[];
  id?: string;
  className?: string;
  /** Home page hides this when the footer gradient CTA sits directly below */
  showContactCard?: boolean;
};

export function FaqSection({
  subject,
  title,
  intro,
  items,
  id = "faq-section",
  className = "",
  showContactCard = true,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  const defaultIntro =
    intro ??
    "Straight answers from how we scope work, communicate, and hand projects over — without a sales script.";

  return (
    <section id={id} className={`section-pad mx-auto max-w-6xl px-4 sm:px-6 ${className}`.trim()}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-600">FAQs</p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
            {title ?? `Questions about ${subject}`}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-600 sm:text-base">{defaultIntro}</p>
          {showContactCard ? (
            <div className="mt-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm ring-1 ring-brand-100/80">
              <p className="font-display text-sm font-bold text-brand-900">Still have questions?</p>
              <p className="mt-1 text-xs text-brand-600">WhatsApp is usually fastest for a custom quote.</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <CtaButton variant="whatsapp" className="w-full sm:w-auto" />
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-brand-200 bg-brand-50 px-5 py-3 text-sm font-bold text-brand-800 transition hover:bg-white sm:w-auto"
                >
                  Contact form
                </Link>
              </div>
            </div>
          ) : null}
        </div>

        <div className="space-y-3">
          {items.map((item, index) => {
            const open = openIndex === index;
            const num = String(index + 1).padStart(2, "0");
            return (
              <motion.div
                key={item.question}
                layout
                className={`overflow-hidden rounded-2xl border transition-shadow duration-300 ${
                  open
                    ? "border-accent-300/60 bg-white shadow-md shadow-accent-500/10 ring-1 ring-accent-400/25"
                    : "border-brand-100 bg-brand-50/40"
                }`}
                style={{ borderLeftWidth: open ? 3 : 1 }}
              >
                <button
                  type="button"
                  className="flex w-full items-start gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      open ? "bg-accent-500 text-brand-950" : "bg-brand-200/80 text-brand-700"
                    }`}
                  >
                    {num}
                  </span>
                  <span className="flex-1 font-display text-sm font-semibold text-brand-900 sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                      open ? "bg-accent-500/15 text-accent-700" : "bg-white text-brand-600 ring-1 ring-brand-200"
                    }`}
                    aria-hidden
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-brand-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-brand-600 sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}