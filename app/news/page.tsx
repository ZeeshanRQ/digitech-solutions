import { buildMetadata } from "@/lib/metadata";
import { IndustryNewsCard } from "@/components/industry-news-card";
import { getIndustryNews, getIndustryNewsFetchedAt } from "@/lib/industry-news";
import { formatBlogDate } from "@/lib/blog-posts";
import { Reveal } from "@/components/motion/reveal";
import { PageHeroLight } from "@/components/page-hero-light";
import { sectionPhotos } from "@/lib/media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Industry news — SEO, marketing, AI",
  description:
    "Headlines on SEO, Google updates, social media, web development and AI for Pakistan and Lahore teams. Snippets and links to original publishers.",
  path: "/news",
});

export default function IndustryNewsPage() {
  const items = getIndustryNews(12);
  const fetchedAt = getIndustryNewsFetchedAt();

  return (
    <>
      <PageHeroLight
        eyebrow="Industry news"
        title="Marketing, SEO and tech headlines"
        paragraphs={[
          "This feed is separate from our blog: we publish our own guides on /blog, while here we surface recent headlines from trusted industry sources.",
          "Digitech Solutions teams in Lahore track Google and platform changes, algorithm updates, and AI tooling news so our client work stays current — these links are for your reading, not Digitech endorsements.",
          `Headlines are pulled from public RSS at build time, last refreshed ${formatBlogDate(fetchedAt.slice(0, 10))}. Items older than about two weeks drop off automatically when new stories arrive.`,
        ]}
        image={sectionPhotos.blogHero}
      />

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <p className="max-w-3xl text-sm leading-relaxed text-brand-600">
            We show title, source, date, and a short snippet only — always with attribution. Click through to the
            publisher for the full article. If you need help applying an update to your site or campaigns in Pakistan or
            abroad,{" "}
            <Link href="/contact" className="font-semibold text-accent-600 hover:underline">
              contact us for a free quote
            </Link>
            .
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.03}>
              <li className="h-full list-none">
                <IndustryNewsCard item={item} />
              </li>
            </Reveal>
          ))}
        </ul>
        {items.length === 0 ? (
          <p className="mt-8 text-center text-brand-600">No recent headlines in the feed. Check back after the next site rebuild.</p>
        ) : null}
        <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50/80 p-6 text-center">
          <p className="text-sm text-brand-700">
            Looking for Digitech&apos;s own long-form guides?{" "}
            <Link href="/blog/" className="inline-flex items-center gap-1 font-semibold text-accent-600 hover:underline">
              Visit the blog
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}