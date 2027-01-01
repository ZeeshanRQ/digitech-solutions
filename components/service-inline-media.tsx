import type { SiteImage as SiteImageMeta } from "@/lib/media";
import inlineMeta from "@/lib/service-inline-images.json";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";

type InlineFile = { file: string; alt: string; width: number; height: number };

function imageForIndex(slug: string, blockIndex: number) {
  const files = (inlineMeta as Record<string, InlineFile[]>)[slug];
  const img = files?.[blockIndex];
  if (!img) return null;
  return {
    src: `/images/services/${slug}/${img.file}`,
    alt: img.alt,
    creditId: `service-inline-${slug}-${img.file.replace(".webp", "")}`,
    width: img.width,
    height: img.height,
  } satisfies SiteImageMeta;
}

export function ServiceInlineMediaRow({
  slug,
  blockIndex,
  className = "",
  align = "center",
}: {
  slug: string;
  blockIndex: number;
  className?: string;
  align?: "start" | "center";
}) {
  const image = imageForIndex(slug, blockIndex);
  if (!image) return null;

  return (
    <section className={`py-8 sm:py-10 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div
            className={`${align === "center" ? "mx-auto " : ""}max-w-3xl overflow-hidden rounded-2xl border border-brand-100 bg-brand-50 shadow-md ring-1 ring-brand-100/90`}
          >
            <SiteImage
              image={image}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
