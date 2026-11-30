"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { HeroMesh } from "@/components/decor/hero-mesh";
import { FlowLines } from "@/components/decor/flow-lines";
import { HeroShowcase } from "@/components/hero-showcase";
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
        initial: { opacity: 0, y: 32 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  const visualMotion = animate
    ? {
        initial: { opacity: 0, scale: 0.96, x: 24 },
        animate: { opacity: 1, scale: 1, x: 0 },
        transition: { duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <section className="relative overflow-hidden text-white">
      <div className="absolute inset-0 bg-brand-950" />
      <HeroMesh />
      <FlowLines className="right-0 top-10 h-48 w-64 sm:w-96 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:gap-12 sm:px-6 sm:py-28 lg:grid-cols-2 lg:py-32">
        <motion.div {...textMotion}>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400" />
            Lahore · Digital marketing & software house
          </p>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Grow faster with{" "}
            <span className="text-gradient-light">marketing that ships</span> — and engineering that holds up
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100/90 sm:text-xl">
            Digitech Solutions combines campaigns, SEO, and design with QA automation, APIs, and WhatsApp automation.
            Built by a software engineer — not a generic agency template.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton variant="primary" className="shadow-glow-accent" />
            <CtaButton
              variant="secondary"
              href="/services"
              className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/15"
            >
              Explore services
            </CtaButton>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-brand-200 sm:mt-10">
            {["SEO & paid ads", "Fast websites", "Custom apps & QA", siteConfig.contact.address.full].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent-400">✓</span> {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="relative lg:justify-self-end" {...visualMotion}>
          {animate && (
            <motion.div
              className="absolute -inset-4 rounded-3xl bg-accent-500/20 blur-3xl"
              animate={{ opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden
            />
          )}
          <FlowLines className="left-[-10%] top-[5%] h-40 w-56 text-accent-300/40" />
          <HeroShowcase />
        </motion.div>
      </div>
    </section>
  );
}