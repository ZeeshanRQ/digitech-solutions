"use client";

import { useCallback, useEffect, useState } from "react";
import type { NewsTopic } from "@/lib/news-topic";
import { IndustryNewsFallbackArt } from "@/components/industry-news-fallback-art";

type IndustryNewsCardImageProps = {
  imageUrl?: string;
  title: string;
  topic: NewsTopic;
  articleUrl: string;
  itemId: string;
  fallbackImage?: string;
};

const LOAD_TIMEOUT_MS = 4500;

export function IndustryNewsCardImage({ imageUrl, title, topic, articleUrl, itemId, fallbackImage }: IndustryNewsCardImageProps) {
  const [useFallback, setUseFallback] = useState(!imageUrl?.trim());

  const markFailed = useCallback(() => setUseFallback(true), []);

  const verifyLoaded = useCallback(
    (img: HTMLImageElement) => {
      if (!img.complete) return false;
      if (img.naturalWidth === 0 || img.naturalHeight === 0) {
        markFailed();
        return false;
      }
      return true;
    },
    [markFailed],
  );

  useEffect(() => {
    if (!imageUrl?.trim()) {
      setUseFallback(true);
      return;
    }
    setUseFallback(false);
    const timer = window.setTimeout(() => {
      const img = document.querySelector<HTMLImageElement>(`img[data-news-img="${itemId}"]`);
      if (img && !verifyLoaded(img)) return;
      if (img && img.complete && img.naturalWidth > 0) return;
      markFailed();
    }, LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [imageUrl, articleUrl, itemId, markFailed, verifyLoaded]);

  return (
    <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-brand-950">
      {useFallback ? (
        <IndustryNewsFallbackArt topic={topic} articleUrl={articleUrl} title={title} imageSrc={fallbackImage} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          data-news-img={itemId}
          src={imageUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
          onError={markFailed}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (!verifyLoaded(img)) markFailed();
          }}
        />
      )}
    </div>
  );
}
