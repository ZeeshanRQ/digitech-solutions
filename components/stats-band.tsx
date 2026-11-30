"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { homeStats, type HomeStat } from "@/lib/home-stats";

function useCountUp(target: number, active: boolean, durationMs = 900) {
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setValue(target);
      return;
    }
    setValue(0);
    let start: number | null = null;
    let frame = 0;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const t = Math.min(1, (ts - start) / durationMs);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    const done = window.setTimeout(() => setValue(target), durationMs + 120);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(done);
    };
  }, [active, target, durationMs, reduce]);

  return value;
}

function NumericStatValue({
  stat,
  active,
}: {
  stat: Extract<HomeStat, { kind: "numeric" }>;
  active: boolean;
}) {
  const reduce = useReducedMotion();
  const n = useCountUp(stat.value, active && !reduce);
  /** Never show a stuck "0" — fall back to final value until the count passes 1 */
  const shown = active && !reduce && n > 0 ? n : stat.value;
  return (
    <p className="font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
      {shown}
      {stat.suffix ? <span className="text-accent-500">{stat.suffix}</span> : null}
    </p>
  );
}

function StatValue({ stat, active }: { stat: HomeStat; active: boolean }) {
  if (stat.kind === "text") {
    return <span className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">{stat.text}</span>;
  }
  return <NumericStatValue stat={stat} active={active} />;
}

function StatItem({ stat, active }: { stat: HomeStat; active: boolean }) {
  return (
    <li className="text-center sm:text-left">
      <StatValue stat={stat} active={active} />
      <p className="mt-1 text-sm font-semibold text-brand-800">{stat.label}</p>
      <p className="mt-0.5 text-xs text-brand-500">{stat.note}</p>
    </li>
  );
}

export function StatsBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15, margin: "0px 0px -20% 0px" });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  useEffect(() => {
    if (inView) setAnimate(true);
  }, [inView]);

  return (
    <section ref={sectionRef} className="relative border-y border-brand-100 bg-white">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-transparent to-brand-500/5" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {homeStats.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={animate} />
          ))}
        </ul>
      </div>
    </section>
  );
}