import Image from "next/image";
import type { NewsTopic } from "@/lib/news-topic";
import { newsFallbackImageForItem, newsFallbackTopicLabel } from "@/lib/news-fallback-images";

type IndustryNewsFallbackArtProps = {
  topic: NewsTopic;
  articleUrl: string;
  title: string;
  className?: string;
  priority?: boolean;
  imageSrc?: string;
};

export function IndustryNewsFallbackArt({
  topic,
  articleUrl,
  title,
  className = "",
  priority = false,
  imageSrc,
}: IndustryNewsFallbackArtProps) {
  const src = imageSrc ?? newsFallbackImageForItem(articleUrl, topic);
  const label = newsFallbackTopicLabel(topic);

  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-brand-950 ${className}`}>
      <Image
        src={src}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 360px"
        className="object-cover"
        priority={priority}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-brand-950/20" aria-hidden />
      <span className="absolute left-3 top-3 rounded-full bg-brand-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan-200 ring-1 ring-white/20 backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}
