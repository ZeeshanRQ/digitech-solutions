import { SiteImage } from "@/components/ui/site-image";
import { heroShowcase } from "@/lib/media";

const metricCards = [
  { title: "SEO traffic", value: "+X%", sub: "PLACEHOLDER metric" },
  { title: "Leads this month", value: "—", sub: "PLACEHOLDER metric" },
  { title: "Tests passed", value: "98%", sub: "PLACEHOLDER — QA demo" },
] as const;

export function HeroShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl shadow-black/50 ring-1 ring-accent-400/30">
        <span className="absolute inset-0 z-10 bg-gradient-to-br from-brand-950/55 via-accent-900/25 to-brand-900/40 mix-blend-multiply pointer-events-none" aria-hidden />
        <span
          className="absolute inset-0 z-10 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent pointer-events-none"
          aria-hidden
        />
        <SiteImage
          image={heroShowcase}
          priority
          sizes="(max-width: 1024px) 92vw, 480px"
          className="aspect-[4/5] w-full object-cover object-center saturate-[0.92] contrast-[1.05]"
        />
        <ul
          className="absolute inset-x-0 bottom-2 z-20 grid grid-cols-3 gap-1.5 px-2 sm:inset-0 sm:block sm:p-4"
          aria-label="Placeholder performance metrics"
        >
          {metricCards.map((card, i) => (
            <li
              key={card.title}
              className={`rounded-lg border border-white/25 bg-white/10 px-2 py-1.5 shadow-lg backdrop-blur-xl sm:absolute sm:max-w-[10.5rem] sm:rounded-xl sm:px-4 sm:py-3 ${
                i === 0 ? "sm:left-4 sm:top-5" : i === 1 ? "sm:right-4 sm:top-20" : "sm:bottom-8 sm:left-6"
              }`}
            >
              <p className="text-[8px] font-bold uppercase leading-tight tracking-wide text-accent-200 sm:text-xs">
                {card.title}
              </p>
              <p className="font-display text-sm font-bold text-white sm:mt-0.5 sm:text-2xl">{card.value}</p>
              <p className="mt-0.5 hidden text-[10px] font-medium text-amber-200/90 sm:block">{card.sub}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-2 text-center text-[10px] text-brand-400 sm:text-left">
        Metric cards are placeholders — not live client data.
      </p>
    </div>
  );
}