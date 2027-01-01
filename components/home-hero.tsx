"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { HeroCollage } from "@/components/hero-collage";
import { bookingCallUrl } from "@/lib/site-config";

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

  const collageMotion = animate
    ? {
        initial: { opacity: 0, y: 24, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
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
      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-9 lg:grid lg:grid-cols-2 lg:items-center lg:gap-7 lg:py-7 xl:gap-10 xl:py-10 2xl:py-12">
        <motion.div {...textMotion}>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-500/25 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-700 shadow-sm backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
            Web, AI & QA engineering
          </p>
          <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.15rem] lg:leading-[1.14] xl:text-[2.5rem] 2xl:text-[2.65rem] 2xl:leading-[1.12]">
            Custom web apps, <span className="text-gradient-dark">AI automation</span> and SEO
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-700 lg:text-[0.95rem] lg:leading-snug xl:text-lg">
            Digitech Solutions builds custom web apps, AI automation and tested software for businesses worldwide —
            with marketing and SEO to help it grow.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CtaButton variant="primary" className="shadow-glow-accent">
              Get a free quote
            </CtaButton>
            <CtaButton
              variant="secondary"
              href={bookingCallUrl("Hi Digitech Solutions — I'd like to book a 15-min call.")}
            >
              Book a 15-min call
            </CtaButton>
            <CtaButton variant="secondary" href="/contact">
              Let&apos;s talk
            </CtaButton>
          </div>
          <ul className="mt-3 hidden flex-wrap gap-x-4 gap-y-1 text-sm text-brand-600 xl:mt-4 xl:flex">
            {["Custom web apps", "AI & WhatsApp automation", "QA & test automation", "SEO & marketing"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent-600">✓</span> {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="mt-8 lg:mt-0" {...collageMotion}>
          <HeroCollage />
        </motion.div>
      </div>
    </section>
  );
}