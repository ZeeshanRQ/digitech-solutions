"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { TestimonialAvatar } from "@/components/testimonial-avatar";
import { homeTestimonials, testimonialLogoSrc, type Testimonial } from "@/lib/testimonials";

const COUNT = homeTestimonials.length;
const AUTOPLAY_MS = 5000;

function slidesVisible(): number {
  if (typeof window === "undefined") return 1;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
}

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

        <TestimonialsCarousel />
      </div>
    </section>
  );
}

function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(1);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  const pointerStartX = useRef<number | null>(null);

  const maxIndex = Math.max(0, COUNT - visible);
  const dotCount = maxIndex + 1;
  const slideShareOfTrack = 100 / COUNT;
  const translatePercent = (index * 100) / COUNT;
  const trackWidthPercent = (COUNT * 100) / visible;

  const syncVisible = useCallback(() => {
    const v = slidesVisible();
    setVisible(v);
    setIndex((i) => Math.min(i, Math.max(0, COUNT - v)));
  }, []);

  useEffect(() => {
    syncVisible();
    setReady(true);
    const mqSm = window.matchMedia("(min-width: 640px)");
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const onChange = () => syncVisible();
    mqSm.addEventListener("change", onChange);
    mqLg.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      mqSm.removeEventListener("change", onChange);
      mqLg.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [syncVisible]);

  const goNext = useCallback(() => {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || !ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, goNext, ready]);

  const primaryName = homeTestimonials[index]?.name ?? "";

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    pointerStartX.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = pointerStartX.current;
    pointerStartX.current = null;
    if (start === null) return;
    const delta = e.clientX - start;
    if (delta > 48) goPrev();
    else if (delta < -48) goNext();
  };

  if (!ready) {
    return (
      <div
        className="mt-10 min-h-[22rem] rounded-2xl border border-brand-100 bg-white/60"
        aria-busy="true"
        aria-label="Loading testimonials"
      />
    );
  }

  return (
    <div
      className="relative mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="flex items-stretch gap-2 sm:gap-4">
        <CarouselNavButton label="Previous testimonial" onClick={goPrev} className="max-sm:hidden">
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </CarouselNavButton>

        <div
          className="min-w-0 w-full flex-1 overflow-hidden py-2"
          data-testid="testimonials-viewport"
        >
          <div
            className="flex touch-pan-y items-stretch transition-transform duration-300 ease-out motion-reduce:transition-none"
            data-testid="testimonials-track"
            style={{
              width: `${trackWidthPercent}%`,
              transform: `translateX(-${translatePercent}%)`,
            }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              pointerStartX.current = null;
            }}
          >
            {homeTestimonials.map((t, i) => (
              <div
                key={t.name}
                className="box-border shrink-0 grow-0 px-2"
                style={{
                  width: `${slideShareOfTrack}%`,
                  flexBasis: `${slideShareOfTrack}%`,
                  maxWidth: `${slideShareOfTrack}%`,
                }}
              >
                <TestimonialCard
                  testimonial={t}
                  isActive={i >= index && i < index + visible}
                  isPrimary={i === index}
                />
              </div>
            ))}
          </div>
        </div>

        <CarouselNavButton label="Next testimonial" onClick={goNext} className="max-sm:hidden">
          <ChevronRight className="h-5 w-5" aria-hidden />
        </CarouselNavButton>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {primaryName ? `Showing testimonial from ${primaryName}${paused ? ", autoplay paused" : ""}` : ""}
      </p>

      <div className="mt-4 flex items-center justify-center gap-3 sm:mt-[1.0625rem] sm:-mb-[7px]">
        {/* Phones: arrows sit beside the dots so the card can use the full width */}
        <CarouselNavButton label="Previous testimonial" onClick={goPrev} className="sm:hidden">
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </CarouselNavButton>
        <div className="flex items-center justify-center" role="tablist" aria-label="Testimonial slides">
          {Array.from({ length: dotCount }, (_, dot) => (
            <button
              key={dot}
              type="button"
              role="tab"
              aria-selected={dot === index}
              aria-label={`Go to slide ${dot + 1} of ${dotCount}`}
              onClick={() => setIndex(dot)}
              className="group flex h-6 items-center justify-center px-[7px]"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  dot === index ? "w-8 bg-accent-500" : "w-2.5 bg-brand-300 group-hover:bg-accent-400"
                }`}
              />
            </button>
          ))}
        </div>
        <CarouselNavButton label="Next testimonial" onClick={goNext} className="sm:hidden">
          <ChevronRight className="h-5 w-5" aria-hidden />
        </CarouselNavButton>
      </div>
    </div>
  );
}

function CarouselNavButton({
  children,
  label,
  onClick,
  className = "",
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-accent-300/50 bg-white text-accent-700 shadow-sm transition hover:border-accent-500 hover:bg-accent-50 hover:text-accent-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 sm:h-11 sm:w-11 ${className}`}
    >
      {children}
    </button>
  );
}

function TestimonialCard({
  testimonial: t,
  isActive,
  isPrimary,
}: {
  testimonial: Testimonial;
  isActive?: boolean;
  isPrimary?: boolean;
}) {
  return (
    <GlassCard
      hover={false}
      className={`group flex h-full min-h-[18.5rem] flex-col p-7 !bg-white/95 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/10 ${
        isPrimary
          ? "border-accent-400/40 ring-2 ring-accent-400/25 shadow-md"
          : isActive
            ? "border-brand-100/80"
            : "border-brand-100/80 opacity-95"
      }`}
    >
      <Quote className="h-10 w-10 text-accent-400/90" strokeWidth={1.5} aria-hidden />
      <TestimonialStars />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-700 line-clamp-6">&ldquo;{t.quote}&rdquo;</blockquote>
      <footer className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
        <TestimonialAvatar name={t.name} photo={t.photo} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold text-brand-900">{t.name}</p>
          <p className="text-sm text-brand-600">
            {t.role}, {t.company}
          </p>
          {t.url ? (
            <a
              href={t.url}
              className="mt-0 -mb-1 inline-block truncate py-1 text-xs font-semibold text-accent-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.url.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          ) : null}
        </div>
        {t.logoFile ? (
          <div className="relative flex h-9 w-16 shrink-0 items-center justify-end">
            <Image
              src={testimonialLogoSrc(t.logoFile)}
              alt={`${t.company} logo`}
              width={64}
              height={36}
              className="max-h-9 w-auto max-w-16 object-contain opacity-80 grayscale transition group-hover:grayscale-0"
            />
          </div>
        ) : null}
      </footer>
    </GlassCard>
  );
}

function TestimonialStars() {
  return (
    <div className="mt-3 flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" aria-hidden />
      ))}
    </div>
  );
}