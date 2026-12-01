"use client";

import type { ServiceProcessStep } from "@/lib/service-content/types";
import { Reveal } from "@/components/motion/reveal";

type ServiceProcessTimelineProps = {
  steps: ServiceProcessStep[];
};

export function ServiceProcessTimeline({ steps }: ServiceProcessTimelineProps) {
  const stepsToShow = steps.slice(0, 5);
  const colClass =
    stepsToShow.length <= 4 ? "lg:grid-cols-4" : stepsToShow.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-5";

  return (
    <ol className="relative mt-10">
      <div
        className="pointer-events-none absolute left-5 top-3 hidden h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-accent-400 via-accent-500/60 to-brand-300 sm:block lg:hidden"
        aria-hidden
      />
      <div
        className={`pointer-events-none absolute left-[10%] right-[10%] top-[1.35rem] hidden h-0.5 bg-gradient-to-r from-accent-400 via-cyan-500 to-brand-300 lg:block`}
        aria-hidden
      />
      <div className={`grid gap-8 ${colClass}`}>
        {stepsToShow.map((step, i) => (
          <Reveal key={step.step} delay={i * 0.05}>
            <li className="relative flex gap-4 sm:pl-0 lg:flex-col lg:items-center lg:text-center">
              <span
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-cyan-600 text-sm font-bold text-brand-950 shadow-lg shadow-cyan-500/25 ring-4 ring-white sm:ml-0"
                aria-hidden
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 pb-2 lg:pt-3">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent-600">{step.step}</p>
                <h3 className="font-display mt-1 text-base font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-600">{step.description}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </div>
    </ol>
  );
}