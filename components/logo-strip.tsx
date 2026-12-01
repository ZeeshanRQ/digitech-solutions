"use client";

import Image from "next/image";
import { useEffect, useMemo, type CSSProperties } from "react";
import { clientLogosHeading, clientLogosSubtitle, trustedClientLogos } from "@/lib/clients";
import { Reveal } from "@/components/motion/reveal";

function LogoTile({ client, eager }: { client: (typeof trustedClientLogos)[number]; eager?: boolean }) {
  const src = `/images/clients/${client.localFile}`;

  return (
    <li className="group/tile relative flex shrink-0 items-center">
      <div
        className="flex h-[4.75rem] w-[11.5rem] items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-6 shadow-[0_8px_30px_rgba(15,41,64,0.06)] backdrop-blur-md transition duration-300 sm:h-20 sm:w-[12.5rem] group-hover/tile:border-accent-200/50 group-hover/tile:bg-white/70 group-hover/tile:shadow-lg group-hover/tile:shadow-accent-500/10"
        title={client.name}
      >
        {client.format === "svg" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={client.alt}
            width={180}
            height={56}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="max-h-12 min-h-10 w-auto max-w-[9.5rem] object-contain object-center opacity-90 grayscale transition duration-500 group-hover/tile:scale-[1.03] group-hover/tile:opacity-100 group-hover/tile:grayscale-0"
          />
        ) : (
          <Image
            src={src}
            alt={client.alt}
            width={180}
            height={56}
            loading={eager ? "eager" : "lazy"}
            className="max-h-12 min-h-10 w-auto max-w-[9.5rem] object-contain object-center opacity-90 grayscale transition duration-500 group-hover/tile:scale-[1.03] group-hover/tile:opacity-100 group-hover/tile:grayscale-0"
          />
        )}
      </div>
      <span
        className="absolute -right-3 hidden h-10 w-px bg-gradient-to-b from-transparent via-brand-200/80 to-transparent sm:block"
        aria-hidden
      />
    </li>
  );
}

function MarqueeRow({
  items,
  reverse,
  eager,
  ariaLabel,
}: {
  items: typeof trustedClientLogos;
  reverse?: boolean;
  eager?: boolean;
  ariaLabel: string;
}) {
  const track = useMemo(() => [...items, ...items], [items]);
  return (
    <div
      className="logo-marquee-shell marquee-fade-edges overflow-hidden py-1"
      style={{ "--marquee-fade": "#f3f8fb" } as CSSProperties}
    >
      <ul
        className={`flex w-max items-center gap-5 px-6 sm:gap-6 ${reverse ? "logo-marquee-reverse" : "logo-marquee"}`}
        aria-label={ariaLabel}
      >
        {track.map((client, i) => (
          <LogoTile key={`${client.id}-${i}`} client={client} eager={eager && i < 8} />
        ))}
      </ul>
    </div>
  );
}

export function LogoStrip() {
  const { rowA, rowB } = useMemo(() => {
    const mid = Math.ceil(trustedClientLogos.length / 2);
    return {
      rowA: trustedClientLogos,
      rowB: [...trustedClientLogos.slice(mid), ...trustedClientLogos.slice(0, mid)],
    };
  }, []);

  useEffect(() => {
    trustedClientLogos.forEach((client) => {
      const img = new window.Image();
      img.src = `/images/clients/${client.localFile}`;
    });
  }, []);

  const useSecondRow = trustedClientLogos.length >= 16;

  return (
    <section
      id="trusted-by"
      className="overflow-hidden border-y border-brand-100/80 bg-gradient-to-b from-brand-50 via-[#f3f8fb] to-brand-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-xl font-bold text-brand-900 sm:text-2xl">
            {clientLogosHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-snug text-brand-600 sm:text-base md:whitespace-nowrap">
            {clientLogosSubtitle}
          </p>
        </Reveal>
      </div>
      <Reveal className="mt-10 space-y-5" delay={0.06}>
        <MarqueeRow items={rowA} eager ariaLabel="Client logos — row one" />
        {useSecondRow ? (
          <MarqueeRow items={rowB} reverse ariaLabel="Client logos — row two" />
        ) : null}
      </Reveal>
    </section>
  );
}