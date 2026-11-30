import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import { formatBlogDate, getLatestBlogPosts } from "@/lib/blog-posts";
import { blogCovers } from "@/lib/media";

export function HomeBlogSection() {
  const posts = getLatestBlogPosts(3);

  return (
    <section id="home-blog" className="border-y border-brand-100 bg-gradient-to-b from-white to-brand-50/80">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-center text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">Our blog</p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
                Insights on marketing, web &amp; automation
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-brand-600 sm:mx-0">
                Practical notes for Lahore and Pakistan—SEO, websites, and WhatsApp workflows, without filler stats.
              </p>
            </div>
            <Link
              href="/blog"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-300 bg-white px-5 py-2.5 text-sm font-semibold text-accent-700 shadow-sm transition hover:border-accent-500 hover:bg-accent-50 sm:mt-0"
            >
              View all articles
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => {
            const cover = blogCovers[post.slug];
            return (
              <Reveal key={post.slug} delay={i * 0.06}>
                <li className="h-full">
                  <GlassCard
                    hover={false}
                    className="flex h-full flex-col overflow-hidden !bg-white/95 !p-0 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/10"
                  >
                    {cover ? (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative block aspect-[1.91/1] w-full overflow-hidden bg-brand-100"
                      >
                        <SiteImage
                          image={cover}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition duration-500 hover:scale-[1.03]"
                        />
                      </Link>
                    ) : null}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-accent-500/10 px-2.5 py-0.5 font-semibold text-accent-700">
                          {post.category}
                        </span>
                        <time dateTime={post.publishedAt} className="text-brand-500">
                          {formatBlogDate(post.publishedAt)}
                        </time>
                      </div>
                      <h3 className="font-display mt-3 text-lg font-bold leading-snug text-brand-900">
                        <Link href={`/blog/${post.slug}`} className="hover:text-accent-700">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-brand-600">
                        {post.excerpt}
                      </p>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-600 hover:text-accent-700 hover:underline"
                      >
                        Read more
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>
                  </GlassCard>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}