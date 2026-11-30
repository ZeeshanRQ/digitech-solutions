import { statsBand } from "@/lib/home-content";
import { Reveal } from "@/components/motion/reveal";

export function StatsBand() {
  return (
    <section className="relative border-y border-brand-100 bg-white">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-transparent to-brand-500/5" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-amber-700">
          PLACEHOLDER metrics — verify before publishing
        </p>
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {statsBand.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <li className="text-center sm:text-left">
                <p className="font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
                  {stat.value}
                  <span className="text-accent-500">{stat.suffix}</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-800">{stat.label}</p>
                <p className="mt-0.5 text-xs text-brand-500">{stat.note}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}