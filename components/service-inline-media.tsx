import type { ServiceExtendedContent } from "@/lib/service-content/types";
import type { SiteImage as SiteImageMeta } from "@/lib/media";
import inlineMeta from "@/lib/service-inline-images.json";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";

type InlineFile = { file: string; alt: string; width: number; height: number };

function blockForIndex(slug: string, content: ServiceExtendedContent, blockIndex: number) {
  const files = (inlineMeta as Record<string, InlineFile[]>)[slug];
  const img = files?.[blockIndex];
  if (!img) return null;
  const overview = content.overviewParagraphs;
  return {
    image: {
      src: `/images/services/${slug}/${img.file}`,
      alt: img.alt,
      creditId: `service-inline-${slug}-${img.file.replace(".webp", "")}`,
      width: img.width,
      height: img.height,
    } satisfies SiteImageMeta,
    side: (blockIndex % 2 === 0 ? "right" : "left") as "left" | "right",
    paragraphs: [
      overview[blockIndex] ?? overview[0],
      overview[Math.min(blockIndex + 2, overview.length - 1)],
    ].filter((p, idx, arr) => p && arr.indexOf(p) === idx),
  };
}

export function ServiceInlineMediaRow({
  slug,
  content,
  blockIndex,
  className = "",
}: {
  slug: string;
  content: ServiceExtendedContent;
  blockIndex: number;
  className?: string;
}) {
  const block = blockForIndex(slug, content, blockIndex);
  if (!block) return null;

  return (
    <section className={`section-pad ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div
            className={`flex flex-col gap-8 lg:items-center ${
              block.side === "right" ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            <div className="w-full shrink-0 lg:max-w-[min(100%,22rem)] xl:max-w-md">
              <div className="relative overflow-hidden rounded-2xl border border-brand-100 bg-brand-50 shadow-md ring-1 ring-brand-100/90">
                <SiteImage
                  image={block.image}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 360px"
                />
              </div>
            </div>
            <div className="min-w-0 flex-1 space-y-4 text-base leading-relaxed text-brand-700 sm:text-lg">
              {block.paragraphs.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}