import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { ServiceCardLink } from "@/components/service-card-link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/services";

const categoryLabel = (category: "marketing" | "engineering") =>
  category === "marketing" ? "Marketing" : "Engineering";

export function HomeServicesSection() {
  return (
    <section
      id="home-services-section"
      className="relative border-b border-accent-200/20 bg-gradient-to-b from-[#eaf8fa] via-[#f3fbfc] to-white"
    >
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Marketing plus engineering — one team in Lahore"
            description="Everything a typical digital agency offers, plus the software skills most don't — in one consistent service lineup."
          />
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.03} className="h-full">
              <li className="h-full">
                <ServiceCardLink
                  service={service}
                  variant="light"
                  index={i}
                  displayNumber={i + 1}
                  categoryLabel={categoryLabel(service.category)}
                  lineClamp
                />
              </li>
            </Reveal>
          ))}

          <Reveal delay={services.length * 0.03} className="h-full">
            <li className="h-full">
              <Link
                href="/services"
                className="group glass-card-interactive relative flex h-full min-h-full flex-col overflow-hidden border-brand-200/60 bg-gradient-to-br from-brand-900 via-brand-950 to-accent-950 text-white"
              >
                <div className="relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden bg-accent-900/40">
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 40%, rgba(34,211,238,0.35), transparent 55%), radial-gradient(circle at 70% 60%, rgba(6,182,212,0.25), transparent 50%)",
                    }}
                    aria-hidden
                  />
                  <LayoutGrid className="relative h-14 w-14 text-accent-300" strokeWidth={1.5} aria-hidden />
                </div>
                <div className="flex min-h-[11.5rem] flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-accent-300 ring-1 ring-accent-400/30">
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs font-bold text-brand-600" aria-hidden>
                      12
                    </span>
                  </div>
                  <span className="mb-2 mt-3 w-fit rounded-full bg-accent-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-200">
                    All services
                  </span>
                  <h3 className="font-display text-base font-bold tracking-tight text-white">View all services</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-200 line-clamp-4">
                    Browse every marketing and engineering line — scope, deliverables, and FAQs in one place.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-300 transition-all group-hover:gap-2">
                    Open services hub
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </li>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}