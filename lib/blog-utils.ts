import { blogPosts, type BlogPost } from "./blog-posts";

export const blogFilterCategories = [
  "All",
  "AI",
  "Marketing",
  "SEO",
  "Web",
  "Automation",
  "QA",
  "CRM",
] as const;

export type BlogFilterCategory = (typeof blogFilterCategories)[number];

const categoryMap: Record<string, BlogFilterCategory | "Web" | "Marketing"> = {
  AI: "AI",
  SEO: "SEO",
  Automation: "Automation",
  QA: "QA",
  CRM: "CRM",
  "Web development": "Web",
  "Web design": "Web",
};

export function postMatchesCategory(post: BlogPost, filter: BlogFilterCategory): boolean {
  if (filter === "All") return true;
  if (filter === "Marketing")
    return post.category !== "AI" && /marketing|ads|social|content|branding/i.test(`${post.category} ${post.title}`);
  const mapped = categoryMap[post.category] ?? post.category;
  if (filter === "AI") return post.category === "AI";
  return mapped === filter;
}

export function postMatchesTag(post: BlogPost, tag: string): boolean {
  return Boolean(post.tags?.includes(tag));
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== post.slug)
  .filter((p) => p.category === post.category || p.tags?.some((t) => post.tags?.includes(t)))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getBlogCategoriesForPost(post: BlogPost): string[] {
  const chips = [post.category];
  if (post.tags?.includes("AI Agents")) chips.push("AI Agents");
  return chips;
}