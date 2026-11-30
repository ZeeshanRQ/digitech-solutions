"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { HeroCollage } from "@/components/hero-collage";
import { siteConfig } from "@/lib/site-config";

export function HomeHero() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animate = mounted && !reduce;

  const textMotion = animate
    ? {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#edf6f9] via-white to-brand-50 text-brand-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(34,211,238,0.12), transparent 45%), radial-gradient(circle at 85% 10%, rgba(6,182,212,0.08), transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 lg:pb-10 lg:pt-14">
        <motion.div className="max-w-4xl lg:max-w-3xl" {...textMotion}>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-500/25 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-700 shadow-sm backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
            Lahore · Digital marketing & software house
          </p>
          <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Grow faster with <span className="text-gradient-dark">marketing that ships</span> — and engineering that
            holds up
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-700 sm:text-lg">
            Digitech Solutions combines campaigns, SEO, and design with QA automation, APIs, and WhatsApp automation.
            Built by a software engineer — not a generic agency template.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CtaButton variant="primary" className="shadow-glow-accent" />
            <CtaButton variant="secondary" href="/services">
              Explore services
            </CtaButton>
          </div>
          <ul className="mt-4 hidden flex-wrap gap-x-5 gap-y-1 text-sm text-brand-600 sm:flex">
            {["SEO & paid ads", "Fast websites", "Custom apps & QA", siteConfig.contact.address.full].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent-600">✓</span> {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="mt-6 lg:mt-8"
          {...(animate
            ? {
                initial: { opacity: 0, y: 32 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const },
              }
            : {})}
        >
          <HeroCollage />
        </motion.div>
      </div>
    </section>
  );
}