"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroCollageTiles } from "@/lib/hero-collage";
import { HeroCurves } from "./decor/hero-curves";

export function HeroCollage() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const animate = mounted && !reduce;

  return (
    <div className="relative w-full">
      <div className="relative mx-auto min-h-[22rem] max-w-6xl sm:min-h-[28rem] lg:min-h-[34rem]">
        <HeroCurves className="z-0 opacity-80" />

        {/* Mobile & tablet: horizontal swipe */}
        <ul className="relative z-10 flex gap-3 overflow-x-auto pb-4 pl-1 pr-4 snap-x snap-mandatory scrollbar-thin lg:hidden">
          {heroCollageTiles.map((tile) => (
            <li key={tile.id} className="w-[44%] shrink-0 snap-center sm:w-[38%]">
              <CollageTile tile={tile} animate={false} priority={tile.id === "boardroom"} />
            </li>
          ))}
        </ul>

        {/* Desktop: staggered absolute collage */}
        <ul className="relative z-10 hidden h-full min-h-[34rem] lg:block">
          {heroCollageTiles.map((tile) => (
            <li key={tile.id} className={`absolute w-[24%] ${tile.desktopClass}`}>
              <CollageTile tile={tile} animate={animate} floatDelay={tile.floatDelay} floatY={tile.floatY} priority={tile.id === "boardroom"} />
            </li>
          ))}
          <HeroGlassCards />
        </ul>

        {/* Glass cards on mobile below scroll */}
        <MobileGlassCards />
      </div>
    </div>
  );
}

function MobileGlassCards() {
  return (
    <div className="mt-3 flex flex-wrap gap-2 lg:hidden">
      <HeroGlassCardsInner />
    </div>
  );
}

function CollageTile({
  tile,
  animate,
  floatDelay = 0,
  floatY = 8,
  priority,
}: {
  tile: (typeof heroCollageTiles)[number];
  animate: boolean;
  floatDelay?: number;
  floatY?: number;
  priority?: boolean;
}) {
  const inner = (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 sm:rounded-3xl">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-900/25 via-transparent to-transparent" aria-hidden />
      <Image
        src={tile.src}
        alt={tile.alt}
        fill
        sizes="(max-width: 1024px) 45vw, 280px"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
    </div>
  );

  if (!animate) return inner;

  return (
    <motion.div
      animate={{ y: [0, -floatY, 0] }}
      transition={{ duration: 5.5 + floatDelay, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
    >
      {inner}
    </motion.div>
  );
}

function HeroGlassCards() {
  return (
    <div className="pointer-events-none absolute right-[6%] top-[10%] z-40 hidden flex-col gap-3 lg:flex">
      <HeroGlassCardsInner />
    </div>
  );
}

function HeroGlassCardsInner() {
  return (
    <>
      <div className="max-w-[15rem] rounded-2xl border border-dashed border-amber-300/70 bg-brand-950/85 px-4 py-3 text-white shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">Placeholder testimonial</p>
        <p className="mt-2 text-xs leading-relaxed text-brand-100">
          &ldquo;PLACEHOLDER — Replace with an approved client quote.&rdquo;
        </p>
        <p className="mt-2 text-[10px] font-medium text-brand-400">— [Placeholder name], [Company]</p>
      </div>
      <div className="max-w-[9.5rem] rounded-xl border border-accent-400/40 bg-white/90 px-3 py-2.5 shadow-lg backdrop-blur-md">
        <p className="text-[10px] font-bold uppercase tracking-wider text-accent-700">SEO traffic</p>
        <p className="font-display text-2xl font-bold text-brand-900">+X%</p>
        <p className="text-[9px] text-amber-700">PLACEHOLDER KPI</p>
      </div>
    </>
  );
}