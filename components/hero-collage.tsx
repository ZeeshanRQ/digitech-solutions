"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroCollageTiles } from "@/lib/hero-collage";
import { TestimonialAvatar } from "@/components/testimonial-avatar";
import {
  formatTestimonialAttribution,
  heroFeaturedTestimonial,
} from "@/lib/testimonials";
import { HeroCurves } from "./decor/hero-curves";
import { MobileCollageStrip } from "./mobile-collage-strip";

/** Locked bento height so collage + cards fit above fold at 1280×800 */
const BENTO_HEIGHT =
  "lg:h-[17rem] lg:min-h-[17rem] xl:h-[18.5rem] xl:min-h-[18.5rem] 2xl:h-[20rem] 2xl:min-h-[20rem]";

export function HeroCollage() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const animate = mounted && !reduce;

  return (
    <div className="relative w-full">
      <div className={`relative mx-auto w-full ${BENTO_HEIGHT} lg:max-w-none`}>
        <HeroCurves className="absolute inset-0 z-0 opacity-75" />

        <MobileCollageStrip animate={animate}>
          {heroCollageTiles.map((tile) => (
            <li key={tile.id} className="aspect-[4/5] h-full shrink-0">
              <CollageTile tile={tile} animate={false} priority={tile.id === "boardroom"} mobile />
            </li>
          ))}
        </MobileCollageStrip>

        <div className={`relative z-10 hidden lg:block ${BENTO_HEIGHT}`}>
          <ul
            className={`grid h-full w-full grid-cols-3 grid-rows-3 gap-3 ${BENTO_HEIGHT}`}
            style={{ gridTemplateRows: "repeat(3, minmax(0, 1fr))" }}
          >
            {heroCollageTiles.map((tile) => (
              <li key={tile.id} className={`min-h-0 min-w-0 ${tile.gridClass}`}>
                <CollageTile
                  tile={tile}
                  animate={animate}
                  floatDelay={tile.floatDelay}
                  floatY={tile.floatY}
                  priority={tile.id === "boardroom"}
                />
              </li>
            ))}
          </ul>

          {/* KPI straddles top edge between middle & right columns (over devices, not faces) */}
          <div className="pointer-events-none absolute left-[58%] top-0 z-40 -translate-x-1/2 -translate-y-[38%]">
            <HeroKpiCardDesktop />
          </div>

          {/* Testimonial on bottom-left — overlaps boardroom lower edge / table area */}
          <div className="pointer-events-none absolute bottom-0 left-0 z-40 max-w-[46%] translate-y-[6%]">
            <HeroTestimonialCard />
          </div>
        </div>

        <MobileGlassCards />
      </div>
    </div>
  );
}

function MobileGlassCards() {
  return (
    <div className="relative z-10 mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-stretch lg:hidden">
      <HeroTestimonialCard compact />
      <HeroKpiCard />
    </div>
  );
}

export function CollageTile({
  tile,
  animate,
  floatDelay = 0,
  floatY = 3,
  priority,
  mobile = false,
}: {
  tile: (typeof heroCollageTiles)[number];
  animate: boolean;
  floatDelay?: number;
  floatY?: number;
  priority?: boolean;
  mobile?: boolean;
}) {
  const shell = (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-white/90 bg-brand-100 shadow-lg shadow-brand-900/10 ring-1 ring-brand-100/90 ${
        mobile ? "aspect-[4/5]" : ""
      }`}
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-900/12 via-transparent to-transparent" aria-hidden />
      <Image
        src={tile.src}
        alt={tile.alt}
        fill
        sizes={mobile ? "220px" : "(min-width: 1024px) 200px, 30vw"}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
    </div>
  );

  if (!animate) return shell;

  return (
    <motion.div
      className="h-full min-h-0 w-full"
      animate={{ y: [0, -floatY, 0] }}
      transition={{ duration: 7 + floatDelay, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
    >
      {shell}
    </motion.div>
  );
}

function HeroTestimonialCard({ compact = false }: { compact?: boolean }) {
  const t = heroFeaturedTestimonial;
  return (
    <div
      className={`rounded-xl border border-accent-400/35 bg-brand-950/92 text-white shadow-2xl backdrop-blur-xl ${
        compact ? "max-w-full px-3 py-2.5" : "max-w-[11.25rem] px-2.5 py-2 xl:max-w-[12.5rem] xl:px-3 xl:py-2.5"
      }`}
    >
      <p
        className={`leading-snug text-brand-50 ${
          compact ? "text-[11px]" : "text-[8.5px] xl:text-[9.5px]"
        }`}
      >
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className={`mt-1.5 flex items-center gap-1.5 ${compact ? "gap-2" : ""}`}>
        <TestimonialAvatar
          name={t.name}
          photo={t.photo}
          size="md"
          className="!ring-accent-400 !ring-offset-brand-950"
        />
        <p className={`font-medium text-accent-200 ${compact ? "text-[10px]" : "text-[8px] xl:text-[9px]"}`}>
          {formatTestimonialAttribution(t)}
        </p>
      </div>
    </div>
  );
}

function HeroKpiCardDesktop() {
  return (
    <div className="w-[7.75rem] rounded-lg border border-accent-400/45 bg-white/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
      <p className="text-[8px] font-bold uppercase tracking-wider text-accent-700">What we ship</p>
      <p className="font-display text-[11px] font-bold leading-snug text-brand-900">Websites · SEO · Apps</p>
      <p className="text-[7px] text-brand-500">Lighthouse 90+ target</p>
    </div>
  );
}

function HeroKpiCard() {
  return (
    <div className="rounded-lg border border-accent-400/40 bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md lg:hidden">
      <p className="text-[9px] font-bold uppercase tracking-wider text-accent-700">What we ship</p>
      <p className="font-display text-sm font-bold text-brand-900">Websites · SEO · Apps</p>
      <p className="text-[8px] text-brand-500">Lighthouse 90+ target</p>
    </div>
  );
}