"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { homeTestimonials, testimonialInitials } from "@/lib/testimonials";

export function HomeTestimonials() {
  return (
    <section id="home-testimonials" className="border-y border-brand-100 bg-brand-50/70">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-accent-600">Testimonials</p>
          <h2 className="font-display mx-auto mt-3 max-w-2xl text-center text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            What founders say about working with us
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {homeTestimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <li className="h-full">
                <TestimonialCard testimonial={t} />
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial: t }: { testimonial: (typeof homeTestimonials)[number] }) {
  const initials = testimonialInitials(t.name);

  return (
    <GlassCard className="group flex h-full flex-col p-7 !bg-white/95 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-500/10">
      <Quote className="h-10 w-10 text-accent-400/90" strokeWidth={1.5} aria-hidden />
      <TestimonialStars />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-700">&ldquo;{t.quote}&rdquo;</blockquote>
      <footer className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-700 text-sm font-bold text-white shadow-md shadow-accent-600/25"
          aria-hidden
        >
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold text-brand-900">{t.name}</p>
          <p className="text-sm text-brand-600">
            {t.role}, {t.company}
          </p>
          {t.url ? (
            <a
              href={t.url}
              className="mt-0.5 inline-block truncate text-xs font-semibold text-accent-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.url.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          ) : null}
        </div>
        {t.logoFile ? (
          <div className="relative h-9 w-16 shrink-0">
            <Image
              src={`/images/clients/${t.logoFile}`}
              alt=""
              width={64}
              height={36}
              className="max-h-9 w-auto object-contain opacity-80 grayscale transition group-hover:grayscale-0"
            />
          </div>
        ) : null}
      </footer>
    </GlassCard>
  );
}

function TestimonialStars() {
  return (
    <div className="mt-3 flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" aria-hidden />
      ))}
    </div>
  );
}