import Image from "next/image";
import type { SiteImage } from "@/lib/media";

type SiteImageProps = {
  image: SiteImage;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fill?: boolean;
};

export function SiteImage({
  image,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  fill = false,
}: SiteImageProps) {
  if (fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={className}
    />
  );
}