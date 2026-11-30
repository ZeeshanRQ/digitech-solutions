import { MessageCircle, ShieldCheck, BarChart3, Eye } from "lucide-react";
import { howWeWorkExpectations } from "@/lib/how-we-work-content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/glass-card";

const icons = [MessageCircle, ShieldCheck, BarChart3, Eye];

export function HowWeWorkExpectations() {
  return (
    <section className="border-y border-accent-200/20 bg-gradient-to-b from-[#eaf8fa] via-white to-brand-50">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            title="What you can expect from us"
            description="How we behave on every engagement — marketing, websites, or software."
            align="center"
          />
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {howWeWorkExpectations.map((item, i) => {
            const Icon = icons[i] ?? Eye;
            return (
              <Reveal key={item.title} delay={i * 0.04}>
                <li>
                  <GlassCard className="flex h-full gap-4 p-6 !bg-white/95">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-700">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-brand-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-brand-600">{item.description}</p>
                    </div>
                  </GlassCard>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}