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
      <div className="relative mx-auto min-h-[18rem] max-w-6xl sm:min-h-[22rem] lg:min-h-[24rem]">
        <HeroCurves className="z-0 opacity-80" />

        <ul className="relative z-10 flex gap-3 overflow-x-auto pb-2 pl-1 pr-4 snap-x snap-mandatory lg:hidden">
          {heroCollageTiles.map((tile) => (
            <li key={tile.id} className="w-[44%] shrink-0 snap-center sm:w-[36%]">
              <CollageTile tile={tile} animate={false} priority={tile.id === "boardroom"} aspect="tall" />
            </li>
          ))}
        </ul>

        <div className="relative z-10 hidden lg:block">
          <ul className="grid grid-cols-12 grid-rows-5 gap-2 min-h-[24rem]">
            {heroCollageTiles.map((tile) => (
              <li key={tile.id} className={`${tile.gridClass} min-h-0`}>
                <CollageTile
                  tile={tile}
                  animate={animate}
                  floatDelay={tile.floatDelay}
                  floatY={tile.floatY}
                  priority={tile.id === "boardroom"}
                  aspect={tile.id === "devices" || tile.id === "handshake" ? "wide" : "tall"}
                />
              </li>
            ))}
          </ul>
          <HeroGlassCards />
        </div>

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
  aspect = "tall",
}: {
  tile: (typeof heroCollageTiles)[number];
  animate: boolean;
  floatDelay?: number;
  floatY?: number;
  priority?: boolean;
  aspect?: "tall" | "wide";
}) {
  const aspectClass = aspect === "wide" ? "aspect-[16/10] h-full max-h-full" : "aspect-[4/5] h-full max-h-full";

  const inner = (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-white/80 bg-white shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 lg:rounded-3xl ${aspectClass}`}>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-900/20 via-transparent to-transparent" aria-hidden />
      <Image
        src={tile.src}
        alt={tile.alt}
        fill
        sizes="(max-width: 1024px) 45vw, 220px"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
    </div>
  );

  if (!animate) return inner;

  return (
    <motion.div
      className="h-full"
      animate={{ y: [0, -floatY, 0] }}
      transition={{ duration: 5.5 + floatDelay, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
    >
      {inner}
    </motion.div>
  );
}

function HeroGlassCards() {
  return (
    <div className="pointer-events-none absolute right-[2%] top-[4%] z-40 flex flex-col gap-3">
      <HeroGlassCardsInner />
    </div>
  );
}

function HeroGlassCardsInner() {
  return (
    <>
      <div className="max-w-[14rem] rounded-2xl border border-dashed border-amber-300/70 bg-brand-950/88 px-3.5 py-3 text-white shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">Placeholder testimonial</p>
        <p className="mt-1.5 text-[11px] leading-relaxed text-brand-100">
          &ldquo;PLACEHOLDER — Replace with an approved client quote.&rdquo;
        </p>
        <p className="mt-1.5 text-[9px] font-medium text-brand-400">— [Placeholder name], [Company]</p>
      </div>
      <div className="max-w-[8.5rem] rounded-xl border border-accent-400/40 bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md">
        <p className="text-[9px] font-bold uppercase tracking-wider text-accent-700">SEO traffic</p>
        <p className="font-display text-xl font-bold text-brand-900">+X%</p>
        <p className="text-[8px] text-amber-700">PLACEHOLDER KPI</p>
      </div>
    </>
  );
}