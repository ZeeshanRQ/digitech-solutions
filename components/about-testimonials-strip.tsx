import { Quote } from "lucide-react";
import { homeTestimonials } from "@/lib/testimonials";
import { TestimonialAvatar } from "@/components/testimonial-avatar";
import { testimonialLogoSrc } from "@/lib/testimonials";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import Image from "next/image";

/** Rehan, Maria, Imran, TAAQ last — matches homeTestimonials order */
export function AboutTestimonialsStrip() {
  return (
    <section className="border-y border-brand-100 bg-brand-50/70">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="What clients say" description="Draft quotes — approval on file before wider publication." align="center" />
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeTestimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.04} className="h-full">
              
                <GlassCard className="flex h-full flex-col p-5 !bg-white/95">
                  <Quote className="h-8 w-8 text-accent-500/40" aria-hidden />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-brand-700">&ldquo;{t.quote}&rdquo;</blockquote>
                  <footer className="mt-4 flex items-center gap-3 border-t border-brand-100 pt-4">
                    <TestimonialAvatar name={t.name} photo={t.photo} />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-brand-900">{t.name}</p>
                      <p className="text-xs text-brand-500">{t.role}, {t.company}</p>
                    </div>
                    {t.logoFile ? (
                      <Image
                        src={testimonialLogoSrc(t.logoFile)}
                        alt={`${t.company} logo`}
                        width={40}
                        height={40}
                        className="ml-auto h-8 w-auto max-w-[4rem] object-contain opacity-80"
                      />
                    ) : null}
                  </footer>
                </GlassCard>
              
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}