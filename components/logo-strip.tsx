"use client";

import Image from "next/image";
import { useEffect } from "react";
import { clientLogosHeading, trustedClientLogos } from "@/lib/clients";

function LogoCard({ client, eager }: { client: (typeof trustedClientLogos)[number]; eager?: boolean }) {
  const src = `/images/clients/${client.localFile}`;

  return (
    <li className="group shrink-0">
      <div className="flex h-16 min-w-[8.5rem] items-center justify-center rounded-xl border border-brand-100 bg-white px-5 shadow-sm transition-shadow group-hover:shadow-md">
        {client.format === "svg" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={client.alt}
            width={140}
            height={40}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="max-h-9 min-h-8 min-w-[5rem] w-auto max-w-[7.5rem] object-contain grayscale transition duration-300 group-hover:grayscale-0"
          />
        ) : (
          <Image
            src={src}
            alt={client.alt}
            width={160}
            height={48}
            loading={eager ? "eager" : "lazy"}
            className="max-h-9 min-h-8 min-w-[5rem] w-auto max-w-[7.5rem] object-contain grayscale transition duration-300 group-hover:grayscale-0"
          />
        )}
      </div>
    </li>
  );
}

export function LogoStrip() {
  const track = [...trustedClientLogos, ...trustedClientLogos];

  useEffect(() => {
    trustedClientLogos.forEach((client) => {
      const img = new window.Image();
      img.src = `/images/clients/${client.localFile}`;
    });
  }, []);

  return (
    <section className="overflow-hidden bg-brand-50 py-12">
      <h2 className="text-center font-display text-lg font-bold text-brand-900 sm:text-xl">{clientLogosHeading}</h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-brand-600">
        IT and web work for businesses in the TAAQ Solutions client network — logos from{" "}
        <a href="https://www.taaqsols.com" className="font-semibold text-accent-600 hover:underline" target="_blank" rel="noopener noreferrer">
          taaqsols.com
        </a>
        .
      </p>
      <div className="relative mt-8 mask-fade-x">
        <ul className="logo-marquee flex w-max items-center gap-3 px-4" aria-label="Client logos">
          {track.map((client, i) => (
            <LogoCard key={`${client.id}-${i}`} client={client} eager />
          ))}
        </ul>
      </div>
    </section>
  );
}