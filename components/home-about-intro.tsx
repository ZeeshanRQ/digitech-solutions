"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Megaphone, Gauge, Bot } from "lucide-react";
import { IntroFlowLoops } from "@/components/decor/intro-flow-loops";
import { introPhotos } from "@/lib/media";

const chips = [
  { icon: Megaphone, label: "SEO, ads & social" },
  { icon: Gauge, label: "Lighthouse-first websites" },
  { icon: Bot, label: "QA automation & WhatsApp bots" },
] as const;

type HomeAboutIntroProps = {
  /** Inside HomeTealBand — skip duplicate background and curves */
  nested?: boolean;
};

export function HomeAboutIntro({ nested = false }: HomeAboutIntroProps) {
  const reduce = useReducedMotion();

  const inner = (
    <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-16 xl:py-20">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">Grow your business with</p>
        <h2
          id="home-about-heading"
          className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl lg:text-[2.35rem] lg:leading-tight"
        >
          Lahore&apos;s Digital Marketing &amp; Software Agency
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-700 lg:text-[1.05rem]">
          Digitech Solutions is marketing and engineering under one roof in Lahore: strategic SEO, paid ads, and social
          content alongside fast websites, custom apps, QA automation, and WhatsApp workflows — founded and led by a
          software engineer, not a generic template shop.
        </p>

        <ul className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          {chips.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-accent-400/25 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-brand-800 shadow-sm backdrop-blur-sm"
            >
              <Icon className="h-4 w-4 shrink-0 text-accent-600" aria-hidden />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full bg-accent-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-accent-600/25 transition hover:bg-accent-500"
          >
            About us
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border border-brand-300 bg-white px-6 py-2.5 text-sm font-bold text-brand-800 transition hover:border-accent-400 hover:text-accent-700"
          >
            Our services
          </Link>
        </div>

        <ul className="mt-6 hidden gap-4 text-sm text-brand-600 sm:flex">
          {["One team for campaigns and code", "Lahore studio, remote delivery", "WhatsApp-first project updates"].map(
            (t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-accent-600" strokeWidth={2.5} aria-hidden />
                {t}
              </li>
            ),
          )}
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end">
        <IntroImageStack reduce={!!reduce} />
      </div>
    </div>
  );

  if (nested) {
    return inner;
  }

  return (
    <section
      className="relative overflow-hidden border-y border-accent-200/30 bg-gradient-to-br from-[#e8f6f9] via-[#f0fafb] to-white"
      aria-labelledby="home-about-heading"
    >
      <IntroFlowLoops className="z-0" />
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 0% 50%, rgba(34,211,238,0.12), transparent), radial-gradient(ellipse 60% 40% at 100% 30%, rgba(6,182,212,0.1), transparent)",
        }}
      />
      {inner}
    </section>
  );
}

function IntroImageStack({ reduce }: { reduce: boolean }) {
  const float = reduce
    ? {}
    : {
        animate: { y: [0, -6, 0] },
        transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" as const },
      };
  const floatSlow = reduce
    ? {}
    : {
        animate: { y: [0, 8, 0] },
        transition: { duration: 6.5, repeat: Infinity, ease: "easeInOut" as const, delay: 0.4 },
      };

  return (
    <div className="relative aspect-[4/5] min-h-[18rem] w-full sm:min-h-[20rem] lg:aspect-auto lg:h-[22rem] xl:h-[24rem]">
      <motion.div
        className="absolute left-0 top-0 z-20 w-[58%] max-w-[220px] -rotate-3 shadow-2xl shadow-brand-900/20 lg:w-[52%]"
        {...float}
      >
        <div className="overflow-hidden rounded-2xl border-2 border-white/90 ring-1 ring-brand-900/10">
          <Image
            src={introPhotos.poster.src}
            alt={introPhotos.poster.alt}
            width={400}
            height={520}
            className="h-auto w-full"
            priority
          />
        </div>
      </motion.div>

      <motion.div
        className="absolute right-0 top-6 z-30 w-[62%] rotate-2 shadow-xl shadow-brand-900/15 lg:top-4"
        {...floatSlow}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-white shadow-lg ring-1 ring-brand-100">
          <Image
            src={introPhotos.workspace.src}
            alt={introPhotos.workspace.alt}
            fill
            sizes="(min-width: 1024px) 320px, 55vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-[22%] z-10 w-[48%] rotate-1 shadow-lg shadow-brand-900/10"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border-2 border-white/95 ring-1 ring-accent-200/50">
          <Image
            src={introPhotos.branding.src}
            alt={introPhotos.branding.alt}
            fill
            sizes="(min-width: 1024px) 240px, 45vw"
            className="object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}