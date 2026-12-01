"use client";

import { useState } from "react";
import type { NewsTopic } from "@/lib/news-topic";
import { IndustryNewsFallbackArt } from "@/components/industry-news-fallback-art";

type IndustryNewsCardImageProps = {
  imageUrl?: string;
  title: string;
  topic: NewsTopic;
};

export function IndustryNewsCardImage({ imageUrl, title, topic }: IndustryNewsCardImageProps) {
  const [failed, setFailed] = useState(false);
  const showRemote = Boolean(imageUrl?.trim()) && !failed;

  return (
    <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-brand-100">
      {showRemote ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <IndustryNewsFallbackArt topic={topic} />
      )}
    </div>
  );
}