import Link from "next/link";
import { ArrowRight, CalendarClock, FileStack, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { engagementModels } from "@/lib/engagement-models";

const iconById: Record<string, LucideIcon> = {
  "fixed-scope": FileStack,
  retainer: CalendarClock,
  "dedicated-team": UsersRound,
};

export function HomeHowWeWorkTeaser() {
  return (
    <section id="how-we-work-with-you" className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">How we work</p>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          Flexible ways to work with us
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-brand-600">
          Fixed projects, retainers, or embedded capacity. Hourly work starts from $25/hr and projects start from $1,000. The final quote follows a call.
        </p>
      </Reveal>
      <ul className="mt-6 flex flex-col gap-3 sm:gap-4">
        {engagementModels.map((model, i) => {
          const Icon = iconById[model.id] ?? FileStack;
          return (
            <Reveal as="li" key={model.id} delay={i * 0.04} className="list-none">
              
                <div className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white/95 px-4 py-3.5 shadow-sm sm:items-center sm:px-5 sm:py-4">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/12 text-accent-700 ring-1 ring-accent-400/20"
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-brand-900 sm:text-base">{model.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-brand-600 sm:text-sm">{model.summary}</p>
                  </div>
                </div>
              
            </Reveal>
          );
        })}
      </ul>
      <Reveal delay={0.12}>
        <Link
          href="/how-we-work"
          className="mt-5 -mb-1 inline-flex items-center gap-2 py-1 text-sm font-bold text-accent-600 transition hover:text-accent-700 hover:underline"
        >
          See how we work
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}