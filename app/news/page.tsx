import { buildMetadata } from "@/lib/metadata";
import { IndustryNewsCard } from "@/components/industry-news-card";
import { getIndustryNews, getIndustryNewsFetchedAt } from "@/lib/industry-news";
import { formatBlogDate } from "@/lib/blog-posts";
import { Reveal } from "@/components/motion/reveal";
import { PageHeroLight } from "@/components/page-hero-light";
import { sectionPhotos } from "@/lib/media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";
import { uniqueNewsFallbackImagesForItems } from "@/lib/news-fallback-images";

export const metadata = buildMetadata({
  title: "Industry news — SEO, marketing, AI",
  description:
    "Headlines on SEO, Google updates, social media, web development and AI, with short snippets and links back to the original publishers.",
  path: "/news",
});

export default function IndustryNewsPage() {
  const items = getIndustryNews(12);
  const fetchedAt = getIndustryNewsFetchedAt();
  const fallbackImages = uniqueNewsFallbackImagesForItems(items);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "News", url: absoluteUrl("/news") },
          ]),
          itemListJsonLd(
            "Industry news headlines",
            items.map((item) => ({
              name: item.title,
              url: item.url,
            })),
          ),
        ]}
      />
      <PageHeroLight
        eyebrow="Industry news"
        title="Industry news — SEO, marketing, AI"
        paragraphs={[
          "This feed is separate from our blog: we publish our own guides on /blog, while here we surface recent headlines from trusted industry sources.",
          "We track Google and platform changes, algorithm updates, and AI tooling news so client work stays current — these links are for your reading, not Digitech endorsements.",
          `Headlines are pulled from public RSS at build time, last refreshed ${formatBlogDate(fetchedAt.slice(0, 10))}. Items older than about two weeks drop off automatically when new stories arrive.`,
        ]}
        image={sectionPhotos.blogHero}
      />

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <p className="max-w-3xl text-sm leading-relaxed text-brand-600">
            We show title, source, date, and a short snippet only — always with attribution. Click through to the
            publisher for the full article. If you need help applying an update to your site or campaigns,{" "}
            <Link href="/contact" className="font-semibold text-accent-600 hover:underline">
              contact us for a free quote
            </Link>
            .
          </p>
        </Reveal>
        <h2 className="sr-only">Latest industry headlines</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.03} className="h-full list-none">
              
                <IndustryNewsCard item={item} fallbackImage={fallbackImages.get(item.id)} />
              
            </Reveal>
          ))}
        </ul>
        {items.length === 0 ? (
          <p className="mt-8 text-center text-brand-600">No recent headlines in the feed. Check back after the next site rebuild.</p>
        ) : null}
        <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50/80 p-6 text-center">
          <p className="text-sm text-brand-700">
            Looking for Digitech&apos;s own long-form guides?{" "}
            <Link href="/blog/" className="-my-1 inline-flex items-center gap-1 py-1 font-semibold text-accent-600 hover:underline">
              Visit the blog
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
