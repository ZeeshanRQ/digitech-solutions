"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { BlogPost } from "@/lib/blog-posts";

function withTrailingSlash(href: string) {
  const value = href.trim();
  if (!value.startsWith("/") || value.endsWith("/") || value.includes("#") || /\.[a-z0-9]+$/i.test(value)) {
    return value;
  }
  return `${value}/`;
}

function renderBlock(text: string, key: number) {
  if (text.startsWith("## ")) {
    const id = text
      .slice(3)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return (
      <h2 key={key} id={id} className="font-display mt-10 scroll-mt-28 text-xl font-bold text-brand-900 sm:text-2xl">
        {text.slice(3)}
      </h2>
    );
  }
  if (text.startsWith("LINK:")) {
    const rest = text.slice(5);
    const [href, label] = rest.split("|");
    return (
      <p key={key} className="mt-4">
        <Link href={withTrailingSlash(href)} className="font-semibold text-accent-600 hover:underline">
          {label?.trim() ?? href}
        </Link>
      </p>
    );
  }
  return (
    <p key={key} className="mt-4 text-base leading-relaxed text-brand-700">
      {text}
    </p>
  );
}

export function BlogArticleBody({ post }: { post: BlogPost }) {
  const headings = useMemo(
    () => post.body.filter((b) => b.startsWith("## ")).map((b) => b.slice(3)),
    [post.body],
  );

  const slugify = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[14rem_1fr]">
      {headings.length > 2 ? (
        <aside className="hidden lg:block">
          <nav className="sticky top-28 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm" aria-label="Table of contents">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">On this page</p>
            <ol className="mt-3 space-y-2 text-sm">
              {headings.map((h) => (
                <li key={h}>
                  <a href={`#${slugify(h)}`} className="text-brand-600 hover:text-accent-700">
                    {h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      ) : (
        <div className="hidden lg:block" />
      )}
      <div className="max-w-3xl">
        {post.body.map((block, i) => renderBlock(block, i))}
      </div>
    </div>
  );
}