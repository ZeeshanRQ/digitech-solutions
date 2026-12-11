import type { BlogPost } from "../blog-posts";

/**
 * Posts drafted by scripts/generate-blog-post.mjs.
 * That script rewrites this file. Hand-written posts stay in lib/blog-posts.ts.
 */
export const generatedPosts: BlogPost[] = [];

export const generatedRelatedServices: Record<string, string[]> = {};
