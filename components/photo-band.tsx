import type { SiteImage } from "@/lib/media";
import { SiteImage as SiteImageComponent } from "@/components/ui/site-image";

type PhotoBandProps = {
  image: SiteImage;
  overlay?: "dark" | "light";
  className?: string;
};

export function PhotoBand({ image, overlay = "dark", className = "" }: PhotoBandProps) {
  const overlayClass =
    overlay === "dark"
      ? "bg-gradient-to-r from-brand-950/85 via-brand-950/40 to-brand-950/85"
      : "bg-gradient-to-t from-brand-950/30 to-transparent";

  return (
    <div
      className={`relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-brand-100 shadow-xl shadow-brand-900/10 ${className}`}
    >
      <div className="relative aspect-[21/9] min-h-[12rem] sm:min-h-[14rem]">
        <SiteImageComponent image={image} fill sizes="(max-width: 768px) 100vw, 1152px" />
        <div className={`absolute inset-0 ${overlayClass}`} aria-hidden />
      </div>
    </div>
  );
}