"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { TestimonialAvatar } from "@/components/testimonial-avatar";
import { homeTestimonials, testimonialLogoSrc, type Testimonial } from "@/lib/testimonials";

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
  const autoplay = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true, playOnInit: true }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
      dragFree: false,
      slidesToScroll: 1,
      containScroll: "trimSnaps",
    },
    [autoplay.current],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const ro = new ResizeObserver(() => emblaApi.reInit());
    const node = emblaApi.rootNode();
    if (node) ro.observe(node);
    emblaApi.reInit();
    return () => ro.disconnect();
  }, [emblaApi]);

  const liveName = homeTestimonials[selectedIndex]?.name ?? "";

  return (
    <div
      className="relative mt-10"
      onMouseEnter={() => {
        setPaused(true);
        autoplay.current.stop();
      }}
      onMouseLeave={() => {
        setPaused(false);
        autoplay.current.play();
      }}
      onFocusCapture={() => {
        setPaused(true);
        autoplay.current.stop();
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setPaused(false);
          autoplay.current.play();
        }
      }}
    >
      <div className="flex items-stretch gap-2 sm:gap-4">
        <CarouselNavButton label="Previous testimonial" onClick={scrollPrev}>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </CarouselNavButton>

        <div className="min-w-0 w-full flex-1 py-2">
          <div className="@container overflow-hidden" ref={emblaRef}>
            <ul className="flex items-stretch">
              {homeTestimonials.map((t, i) => (
                <li
                  key={t.name}
                  className="box-border min-w-0 shrink-0 grow-0 flex-[0_0_100cqw] pl-4 pr-1 @[28rem]:flex-[0_0_50cqw] @[60rem]:flex-[0_0_33.333cqw]"
                >
                  <TestimonialCard testimonial={t} isActive={i === selectedIndex} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CarouselNavButton label="Next testimonial" onClick={scrollNext}>
          <ChevronRight className="h-5 w-5" aria-hidden />
        </CarouselNavButton>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {liveName ? `Showing testimonial from ${liveName}${paused ? ", autoplay paused" : ""}` : ""}
      </p>

      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Testimonial slides">
        {homeTestimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            aria-selected={i === selectedIndex}
            aria-label={`Go to testimonial ${i + 1}: ${t.name}`}
            onClick={() => scrollTo(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === selectedIndex ? "w-8 bg-accent-500" : "w-2.5 bg-brand-300 hover:bg-accent-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function CarouselNavButton({
  children,
  label,
  onClick,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="z-[1] flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-accent-300/50 bg-white text-accent-700 shadow-sm transition hover:border-accent-500 hover:bg-accent-50 hover:text-accent-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 sm:h-11 sm:w-11"
    >
      {children}
    </button>
  );
}

function TestimonialCard({ testimonial: t, isActive }: { testimonial: Testimonial; isActive?: boolean }) {
  return (
    <GlassCard
      hover={false}
      className={`group flex h-full min-h-[18.5rem] flex-col p-7 !bg-white/95 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/10 ${
        isActive
          ? "border-accent-400/40 ring-2 ring-accent-400/25 shadow-md"
          : "border-brand-100/80"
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
              className="mt-0.5 inline-block truncate text-xs font-semibold text-accent-600 hover:underline"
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
              alt=""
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
    <div className="mt-3 flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" aria-hidden />
      ))}
    </div>
  );
}