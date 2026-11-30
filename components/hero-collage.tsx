"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroCollageTiles } from "@/lib/hero-collage";
import {
  formatTestimonialAttribution,
  heroFeaturedTestimonial,
} from "@/lib/testimonials";
import { HeroCurves } from "./decor/hero-curves";

export function HeroCollage() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const animate = mounted && !reduce;

  return (
    <div className="relative w-full px-1 sm:px-2">
      <div className="relative mx-auto min-h-[18rem] w-full sm:min-h-[21rem] lg:min-h-[19rem] xl:min-h-[22rem] 2xl:min-h-[24rem]">
        <HeroCurves className="z-0 opacity-70" />

        <ul className="relative z-10 flex gap-3 overflow-x-auto pb-2 pl-1 pr-3 snap-x snap-mandatory lg:hidden">
          {heroCollageTiles.map((tile) => (
            <li key={tile.id} className="w-[42%] shrink-0 snap-center sm:w-[34%]">
              <CollageTile tile={tile} animate={false} priority={tile.id === "boardroom"} />
            </li>
          ))}
        </ul>

        <div className="relative z-10 hidden lg:block">
          <ul className="grid grid-cols-4 grid-rows-4 gap-2 min-h-[19rem] xl:gap-2.5 xl:min-h-[22rem] 2xl:min-h-[24rem] 2xl:gap-3">
            {heroCollageTiles.map((tile) => (
              <li key={tile.id} className={`min-h-0 ${tile.gridClass}`}>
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
          <HeroGlassCards />
          <div className="pointer-events-none absolute right-2 top-2 z-40 hidden lg:block xl:right-3 xl:top-3">
            <HeroKpiCardDesktop />
          </div>
        </div>

        <MobileGlassCards />
      </div>
    </div>
  );
}

function MobileGlassCards() {
  return (
    <div className="mt-3 flex flex-col gap-2 lg:hidden">
      <HeroGlassCardsInner />
    </div>
  );
}

function CollageTile({
  tile,
  animate,
  floatDelay = 0,
  floatY = 6,
  priority,
}: {
  tile: (typeof heroCollageTiles)[number];
  animate: boolean;
  floatDelay?: number;
  floatY?: number;
  priority?: boolean;
}) {
  const aspectClass =
    tile.aspect === "wide" ? "aspect-[16/10] w-full" : "aspect-[4/5] w-full max-h-full";

  const inner = (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/90 bg-white shadow-lg shadow-brand-900/10 ring-1 ring-brand-100/80 xl:rounded-3xl ${aspectClass}`}
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-900/15 via-transparent to-transparent" aria-hidden />
      <Image
        src={tile.src}
        alt={tile.alt}
        fill
        sizes="(max-width: 1024px) 40vw, 200px"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
    </div>
  );

  if (!animate) return inner;

  return (
    <motion.div
      className="h-full w-full"
      animate={{ y: [0, -floatY, 0] }}
      transition={{ duration: 6 + floatDelay, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
    >
      {inner}
    </motion.div>
  );
}

function HeroGlassCards() {
  return (
    <div className="pointer-events-none absolute bottom-4 left-2 z-40 flex max-w-[48%] flex-col gap-2 xl:bottom-5 xl:left-3">
      <HeroTestimonialCard />
    </div>
  );
}

function HeroGlassCardsInner() {
  return (
    <>
      <HeroTestimonialCard compact />
      <HeroKpiCard />
    </>
  );
}

function HeroTestimonialCard({ compact = false }: { compact?: boolean }) {
  const t = heroFeaturedTestimonial;
  return (
    <div
      className={`rounded-2xl border border-accent-400/30 bg-brand-950/90 text-white shadow-2xl backdrop-blur-xl ${
        compact ? "max-w-full px-3.5 py-3" : "max-w-[13.5rem] px-3 py-2.5 xl:max-w-[15rem]"
      }`}
    >
      <p className={`leading-relaxed text-brand-50 ${compact ? "text-xs" : "text-[10px] xl:text-[11px]"}`}>
        &ldquo;{t.quote}&rdquo;
      </p>
      <p className={`mt-1.5 font-medium text-accent-200 ${compact ? "text-[10px]" : "text-[9px] xl:text-[10px]"}`}>
        {formatTestimonialAttribution(t)}
      </p>
    </div>
  );
}

function HeroKpiCardDesktop() {
  return (
    <div className="max-w-[8.5rem] rounded-xl border border-accent-400/40 bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md">
      <p className="text-[9px] font-bold uppercase tracking-wider text-accent-700">SEO traffic</p>
      <p className="font-display text-xl font-bold text-brand-900">+X%</p>
      <p className="text-[8px] text-amber-700">PLACEHOLDER KPI</p>
    </div>
  );
}

function HeroKpiCard() {
  return (
    <div className="max-w-[8.5rem] rounded-xl border border-accent-400/40 bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md lg:hidden">
      <p className="text-[9px] font-bold uppercase tracking-wider text-accent-700">SEO traffic</p>
      <p className="font-display text-xl font-bold text-brand-900">+X%</p>
      <p className="text-[8px] text-amber-700">PLACEHOLDER KPI</p>
    </div>
  );
}