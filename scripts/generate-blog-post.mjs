#!/usr/bin/env node
/**
 * Draft one blog post and register it for the static site.
 *
 * GitHub Models was retired on 30 July 2026. This script calls Google's Gemini
 * API free tier instead. It also asks Gemini for a cover photo. If that image
 * is missing, the script stops and the workflow does not publish the post.
 * The workflow commits a passing draft straight to main.
 * Create a key without turning on billing:
 *   https://aistudio.google.com/apikey
 * Save it as the Actions secret GEMINI_API_KEY. No paid key is used.
 *
 *   node scripts/generate-blog-post.mjs --self-test
 *   node scripts/generate-blog-post.mjs --dry-run
 *   node scripts/generate-blog-post.mjs
 */

import { execFileSync } from "child_process";
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const QUEUE_PATH = path.join(ROOT, "data/blog-topic-queue.json");
const GENERATED_DIR = path.join(ROOT, "lib/blog-generated");
const INDEX_PATH = path.join(GENERATED_DIR, "index.ts");
const COVERS_PATH = path.join(GENERATED_DIR, "covers.ts");
const COVER_DIR = path.join(ROOT, "public/images/blog");
const RESULT_PATH = "/tmp/blog-post-result.json";
const COVER_WIDTH = 1200;
const COVER_HEIGHT = 630;

const SITE_SUFFIX = " | Digitech Solutions";
const MAX_META_TITLE = 60 - SITE_SUFFIX.length;
const CATEGORIES = ["AI", "SEO", "Automation", "QA", "CRM", "Web development", "Web design"];
const DEFAULT_MODEL = "gemini-3.6-flash";
const DEFAULT_IMAGE_MODEL = "gemini-3.1-flash-image";

const DEFAULT_CATEGORY = {
  "offshore-vs-local-agency": "Web development",
  "hiring-dedicated-developers": "Web development",
  "mvp-cost-and-timeline": "Web development",
  "nextjs-vs-wordpress": "Web development",
  "outsourcing-qa": "QA",
  "ai-chatbot-for-company-documents": "AI",
};

const DEFAULT_SERVICES = {
  "offshore-vs-local-agency": ["hire-developers", "full-stack-web-development"],
  "hiring-dedicated-developers": ["hire-developers", "qa-test-automation"],
  "mvp-cost-and-timeline": ["full-stack-web-development", "nextjs-development"],
  "nextjs-vs-wordpress": ["nextjs-development", "website-ecommerce-design"],
  "outsourcing-qa": ["qa-test-automation", "hire-developers"],
  "ai-chatbot-for-company-documents": ["ai-development-integration", "ai-chatbots-whatsapp-automation"],
};

const BANNED = [
  { re: /%/, why: "do not use percentages" },
  { re: /[$£€]\s?\d/, why: "do not invent prices" },
  { re: /\b\d+\s?x\b/i, why: "do not use multipliers such as 3x" },
  { re: /studies show|research shows|according to/i, why: "do not cite studies or sources we did not give you" },
  { re: /testimonials?|our clients|clients say|a client told|client said/i, why: "do not invent clients or testimonials" },
  { re: /as an ai|language model|this (post|article) was generated/i, why: "do not mention that the draft is automated" },
  { re: /[“"][^“"]{12,}[”"]\s*[—–-]\s*[A-Z]/, why: "do not include a quoted testimonial" },
];

function read(file) {
  return readFileSync(file, "utf8");
}

function norm(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function hasWord(haystack, token) {
  const needle = norm(token);
  if (!needle) return false;
  return norm(haystack)
    .split(" ")
    .filter(Boolean)
    .some((word) => word === needle || word.startsWith(needle));
}

function wordCount(text) {
  return String(text || "")
    .split(/\s+/)
    .filter(Boolean).length;
}

function proseWordCount(body) {
  return wordCount(body.filter((line) => !line.startsWith("LINK:")).join(" "));
}

function oneLine(value) {
  return String(value || "")
    .replace(/[“”"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value) {
  return norm(value).replace(/ /g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function loadServices() {
  const src = read(path.join(ROOT, "lib/services.ts"));
  const services = [];
  const re = /slug: "([^"]+)",\s*title: "([^"]+)"/g;
  for (const match of src.matchAll(re)) {
    services.push({ slug: match[1], title: match[2] });
  }
  return services;
}

function loadHandwrittenPosts() {
  const src = read(path.join(ROOT, "lib/blog-posts.ts"));
  const posts = [];
  const re = /(?<![A-Za-z])slug: "([^"]+)",\s*title: "([^"]+)"/g;
  for (const match of src.matchAll(re)) {
    const publishedAt = src.slice(match.index, match.index + 1200).match(/publishedAt: "(\d{4}-\d{2}-\d{2})"/)?.[1] || "";
    posts.push({ slug: match[1], title: match[2], publishedAt });
  }
  return posts;
}

function loadGeneratedPosts() {
  let files = [];
  try {
    files = readdirSync(GENERATED_DIR);
  } catch {
    return [];
  }
  const posts = [];
  for (const name of files) {
    if (!name.endsWith(".ts") || name === "index.ts") continue;
    const src = read(path.join(GENERATED_DIR, name));
    const slug = src.match(/export const slug = "([^"]+)"/)?.[1];
    const title = src.match(/export const title = "([^"]+)"/)?.[1];
    const publishedAt = src.match(/"publishedAt": "(\d{4}-\d{2}-\d{2})"/)?.[1] || "";
    if (!slug || !title) continue;
    posts.push({ slug, title, publishedAt, base: name.replace(/\.ts$/, "") });
  }
  return posts;
}

function loadPosts() {
  return [...loadHandwrittenPosts(), ...loadGeneratedPosts()];
}

function loadQueue() {
  const parsed = JSON.parse(read(QUEUE_PATH));
  if (!Array.isArray(parsed.topics)) throw new Error("Topic queue is missing a topics array.");
  return parsed.topics;
}

function renderQueue(topics) {
  return `${JSON.stringify({ topics }, null, 2)}\n`;
}

function coveredBy(topic, posts) {
  for (const post of posts) {
    if (post.slug === topic.id) return post;
    const groups = Array.isArray(topic.coveredIf) ? topic.coveredIf : [];
    const text = `${post.title} ${post.slug}`;
    const hit = groups.some(
      (group) => Array.isArray(group) && group.length > 0 && group.every((token) => hasWord(text, token)),
    );
    if (hit) return post;
  }
  return null;
}

function postOnDate(posts, date) {
  return posts.find((post) => post.publishedAt === date) || null;
}

function allowedPaths(services, posts) {
  const paths = new Set(["/contact", "/blog", "/services", "/how-we-work", "/about", "/portfolio"]);
  for (const service of services) paths.add(`/services/${service.slug}`);
  for (const post of posts) paths.add(`/blog/${post.slug}`);
  return paths;
}

function serviceName(services, slug) {
  return services.find((service) => service.slug === slug)?.title || slug;
}

function importIdent(slug) {
  const name = slug.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());
  return /^[A-Za-z_]/.test(name) ? name : `post${name}`;
}

function emptyIndex() {
  return `import type { BlogPost } from "../blog-posts";

/**
 * Posts drafted by scripts/generate-blog-post.mjs.
 * That script rewrites this file. Hand-written posts stay in lib/blog-posts.ts.
 */
export const generatedPosts: BlogPost[] = [];

export const generatedRelatedServices: Record<string, string[]> = {};
`;
}

function renderIndex(modules) {
  if (modules.length === 0) return emptyIndex();
  const imports = modules.map((mod) => `import * as ${mod.ident} from "./${mod.base}";`).join("\n");
  const posts = modules.map((mod) => `  asPost(${mod.ident}),`).join("\n");
  const related = modules
    .map((mod) => `  [${mod.ident}.slug]: [...${mod.ident}.relatedServices],`)
    .join("\n");
  return `import type { BlogPost } from "../blog-posts";
${imports}

/**
 * Posts drafted by scripts/generate-blog-post.mjs.
 * That script rewrites this file. Hand-written posts stay in lib/blog-posts.ts.
 */

type DraftModule = {
  slug: string;
  title: string;
  body: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  relatedServices: readonly string[];
  meta: {
    metaTitle: string;
    metaDescription: string;
    excerpt: string;
    category: string;
    tags: readonly string[];
    publishedAt: string;
    readMinutes: number;
  };
};

function asPost(entry: DraftModule): BlogPost {
  return {
    slug: entry.slug,
    title: entry.title,
    metaTitle: entry.meta.metaTitle,
    metaDescription: entry.meta.metaDescription,
    excerpt: entry.meta.excerpt,
    category: entry.meta.category,
    publishedAt: entry.meta.publishedAt,
    readMinutes: entry.meta.readMinutes,
    body: [...entry.body],
    tags: [...entry.meta.tags],
    faqs: entry.faqs.map((item) => ({ question: item.question, answer: item.answer })),
  };
}

export const generatedPosts: BlogPost[] = [
${posts}
];

export const generatedRelatedServices: Record<string, string[]> = {
${related}
};
`;
}

function renderModule(post) {
  const meta = {
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    publishedAt: post.publishedAt,
    readMinutes: post.readMinutes,
  };
  return `/** Drafted by scripts/generate-blog-post.mjs. Edit the wording on the pull request if you want to. */

export const slug = ${JSON.stringify(post.slug)};

export const title = ${JSON.stringify(post.title)};

export const relatedServices: string[] = ${JSON.stringify(post.relatedServices, null, 2)};

export const body: string[] = ${JSON.stringify(post.body, null, 2)};

export const faqs: { question: string; answer: string }[] = ${JSON.stringify(post.faqs, null, 2)};

export const meta = ${JSON.stringify(meta, null, 2)};
`;
}

function bannedHit(text) {
  for (const rule of BANNED) {
    if (rule.re.test(text)) return rule.why;
  }
  return null;
}

function normalizeBody(value) {
  const blocks = Array.isArray(value)
    ? value.map((item) => String(item))
    : String(value || "").split(/\n\s*\n/);
  return blocks
    .map((block) => block.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith("### ")) return `## ${block.slice(4)}`;
      if (block.startsWith("# ")) return `## ${block.slice(2)}`;
      const link = block.match(/^\[([^\]]+)\]\((\/[^)\s]+)\)/);
      if (link) return `LINK:${link[2].replace(/\/$/, "")}|${link[1]}`;
      return block;
    });
}

function normalizePost(raw, topic, services, allowed, publishedAt) {
  const title = oneLine(raw.title || topic.title);
  const category = CATEGORIES.includes(raw.category)
    ? raw.category
    : DEFAULT_CATEGORY[topic.id] || "Web development";
  const known = new Set(services.map((service) => service.slug));
  const related = [];
  const suggested = Array.isArray(raw.relatedServices) ? raw.relatedServices : [];
  const fallback = [
    ...suggested,
    ...(DEFAULT_SERVICES[topic.id] || []),
    ...services.map((service) => service.slug),
  ];
  for (const slug of fallback) {
    if (related.length >= 2) break;
    if (known.has(slug) && !related.includes(slug)) related.push(slug);
  }
  let tags = Array.isArray(raw.tags)
    ? raw.tags.map((tag) => oneLine(tag)).filter((tag) => tag && tag.length <= 24)
    : [];
  tags = [...new Set(tags)].slice(0, 4);
  if (tags.length < 2) tags = [category, "Guide"];

  const body = [];
  for (const block of normalizeBody(raw.body)) {
    if (!block.startsWith("LINK:")) {
      body.push(block);
      continue;
    }
    const rest = block.slice(5);
    const sep = rest.indexOf("|");
    if (sep === -1) continue;
    const pathName = rest.slice(0, sep).trim().replace(/\/$/, "");
    const text = oneLine(rest.slice(sep + 1));
    if (!allowed.has(pathName) || !text) continue;
    body.push(`LINK:${pathName}|${text}`);
  }

  const faqs = (Array.isArray(raw.faqs) ? raw.faqs : [])
    .map((item) => ({
      question: oneLine(item?.question),
      answer: oneLine(item?.answer),
    }))
    .filter((item) => item.question && item.answer)
    .slice(0, 6);

  const post = {
    slug: topic.id,
    title,
    metaTitle: oneLine(raw.metaTitle),
    metaDescription: oneLine(raw.metaDescription),
    excerpt: oneLine(raw.excerpt),
    category,
    tags,
    publishedAt,
    readMinutes: Math.max(5, Math.round(proseWordCount(body) / 200)),
    body,
    faqs,
    relatedServices: related,
  };
  return post;
}

function validatePost(post, posts) {
  const errors = [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) errors.push("Slug is not lowercase with hyphens.");
  if (posts.some((item) => item.slug === post.slug)) errors.push(`A post with slug ${post.slug} already exists.`);
  if (post.title.length < 12 || post.title.length > 90) errors.push("Title must be 12 to 90 characters.");
  if (post.metaTitle.length < 10 || post.metaTitle.length > MAX_META_TITLE) {
    errors.push(`SEO title must be 10 to ${MAX_META_TITLE} characters so the browser title stays under 60.`);
  }
  if (post.metaDescription.length < 120 || post.metaDescription.length > 160) {
    errors.push(`Meta description must be 120 to 160 characters (it is ${post.metaDescription.length}).`);
  }
  if (post.excerpt.length < 80 || post.excerpt.length > 220) {
    errors.push(`Excerpt must be 80 to 220 characters (it is ${post.excerpt.length}).`);
  }
  if (!CATEGORIES.includes(post.category)) errors.push("Category is not one used on the blog.");
  if (post.relatedServices.length !== 2) errors.push("Pick exactly two real service slugs.");
  const headings = post.body.filter((line) => line.startsWith("## ")).length;
  if (headings < 5 || headings > 12) errors.push(`Use 5 to 12 headings (found ${headings}).`);
  const links = post.body.filter((line) => line.startsWith("LINK:"));
  if (links.length < 2) errors.push("Add at least two internal LINK lines to real pages.");
  for (const line of links) {
    if (!/^LINK:\/[a-z0-9/-]+\|[^|]+$/.test(line)) errors.push(`Bad link line: ${line}`);
  }
  const words = proseWordCount(post.body);
  if (words < 1000 || words > 1400) errors.push(`Write 1,000 to 1,400 words (found ${words}).`);
  if (post.faqs.length < 4 || post.faqs.length > 6) errors.push("Include 4 to 6 FAQs.");
  for (const faq of post.faqs) {
    if (!faq.question.endsWith("?")) errors.push(`FAQ question must end with a question mark: ${faq.question}`);
    if (faq.answer.length < 40) errors.push("Each FAQ answer needs at least 40 characters.");
  }
  const scanned = [
    post.title,
    post.metaTitle,
    post.metaDescription,
    post.excerpt,
    ...post.body.filter((line) => !line.startsWith("LINK:")),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join("\n");
  const hit = bannedHit(scanned);
  if (hit) errors.push(hit);
  return errors;
}

function articlePrompt(topic, services, posts, allowed) {
  const serviceLines = services.map((service) => `- ${service.slug}: ${service.title}`).join("\n");
  const postLines = posts.map((post) => `- ${post.title}`).join("\n");
  const paths = [...allowed].sort().join(", ");
  return `You write an original blog post for Digitech Solutions, a web, AI, SEO and marketing agency in Lahore that works with clients worldwide.

Return only a JSON object with this shape:
{
  "title": "headline, 12 to 90 characters",
  "metaTitle": "SEO title, 10 to ${MAX_META_TITLE} characters",
  "metaDescription": "120 to 160 characters",
  "excerpt": "80 to 220 characters",
  "category": "one of: ${CATEGORIES.join(", ")}",
  "tags": ["two to four short tags"],
  "relatedServices": ["two slugs from the service list"],
  "body": ["paragraph", "## Heading", "LINK:/services/seo|SEO services"],
  "faqs": [{"question": "Question?", "answer": "Answer."}]
}

Topic: ${topic.title}
Assignment: ${topic.brief}

Rules:
- Write for a global buyer in plain English. Be practical. Do not hype.
- Aim for 1,100 to 1,300 words so the article stays inside 1,000 to 1,400. Headings count. LINK lines do not.
- Use 5 to 10 headings, each as its own block starting with "## ".
- Do not invent statistics, percentages, prices, client names, quotes, or testimonials.
- Do not say that results are typical, and do not cite studies. Say that scope is agreed in a written quote.
- Do not name or copy other agencies.
- Do not mention AI writing or that this draft was generated.
- No markdown bold, no bullet lists, and no HTML.
- Put at least two internal links in the body. Each link is its own block: LINK:/path|Visible label
- Use only these paths: ${paths}
- Place each link just after the paragraph it supports.
- Include 4 to 6 FAQs. Same honesty rules.

Services we actually sell:
${serviceLines}

Posts already on the blog. Do not repeat them:
${postLines}`;
}

function proposalPrompt(services, posts) {
  const serviceLines = services.map((service) => `- ${service.slug}: ${service.title}`).join("\n");
  const postLines = posts.map((post) => `- ${post.title}`).join("\n");
  return `Propose one new blog topic for Digitech Solutions, a web, AI, SEO and marketing agency that serves clients worldwide.

Return only JSON:
{
  "id": "kebab-case-slug",
  "title": "plain headline",
  "brief": "what the article should teach, in 2 or 3 sentences",
  "coveredIf": [["word", "word"]]
}

The topic must be useful to a buyer of the services below, and it must not repeat a post already on the blog.
coveredIf lists word groups. Include a group that would match this topic if those words appeared in another title.
Do not invent a service we do not sell. Do not use statistics.

Services:
${serviceLines}

Existing posts:
${postLines}`;
}

function distinctiveWords(title) {
  const stop = new Set([
    "about", "after", "agency", "before", "build", "business", "choose", "company", "could",
    "from", "guide", "have", "into", "should", "that", "their", "there", "these", "this",
    "what", "when", "where", "which", "with", "your", "would",
  ]);
  return norm(title)
    .split(" ")
    .filter((word) => word.length > 3 && !stop.has(word))
    .slice(0, 4);
}

function normalizeIdea(raw) {
  const title = oneLine(raw.title);
  const id = slugify(raw.id || title);
  let coveredIf = Array.isArray(raw.coveredIf) ? raw.coveredIf : [];
  coveredIf = coveredIf
    .filter((group) => Array.isArray(group))
    .map((group) => group.map((token) => norm(token)).filter(Boolean))
    .filter((group) => group.length > 0);
  if (coveredIf.length === 0) {
    const words = distinctiveWords(title);
    if (words.length) coveredIf = [words];
  }
  return {
    id,
    title,
    brief: oneLine(raw.brief),
    coveredIf,
  };
}

function validateIdea(topic, posts) {
  const errors = [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(topic.id) || topic.id.length < 8) {
    errors.push("Topic id must be a lowercase slug of at least 8 characters.");
  }
  if (topic.title.length < 12 || topic.title.length > 90) errors.push("Topic title must be 12 to 90 characters.");
  if (topic.brief.length < 80) errors.push("Topic brief is too short.");
  const covered = coveredBy(topic, posts);
  if (covered) errors.push(`That topic is already covered by "${covered.title}".`);
  return errors;
}

class GeminiError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.retryVersion = Boolean(options.retryVersion);
  }
}

async function geminiOnce(version, prompt) {
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const key = process.env.GEMINI_API_KEY;
  const response = await fetch(
    `https://generativelanguage.googleapis.com/${version}/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
        },
      }),
    },
  );
  const detail = await response.text();
  if (response.status === 404) {
    throw new GeminiError(`Gemini ${version} returned 404: ${detail.slice(0, 300)}`, { retryVersion: true });
  }
  if (response.status === 429) {
    throw new GeminiError("The free Gemini quota is used up for now. The next scheduled run will try again.");
  }
  if (!response.ok) {
    const hint =
      response.status === 400 || response.status === 404
        ? ` If the model id was rejected, set the Actions variable GEMINI_MODEL to a free model such as gemini-3.5-flash-lite, gemini-3.8-flash, or gemini-4-hydrogen.`
        : "";
    throw new GeminiError(`Gemini request failed (${response.status}): ${detail.slice(0, 400)}.${hint}`);
  }
  const data = JSON.parse(detail);
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((part) => part.text || "").join("").trim();
  if (!text) {
    const reason = data.candidates?.[0]?.finishReason || data.promptFeedback?.blockReason || "empty";
    throw new GeminiError(`Gemini returned no text (${reason}).`);
  }
  return text;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableGeminiError(error) {
  const message = String(error?.message || "");
  return /quota is used up|returned 429|failed \(429\)|failed \(500\)|failed \(503\)|returned no text/i.test(message);
}

async function gemini(prompt) {
  if (!process.env.GEMINI_API_KEY) {
    throw new GeminiError(
      [
        "GEMINI_API_KEY is not set.",
        "GitHub Models was retired on 30 July 2026, so this workflow uses the free Gemini API.",
        "1. Open https://aistudio.google.com/apikey and create a key. Do not turn on billing.",
        "2. In this repository, go to Settings → Secrets and variables → Actions.",
        "3. Add a repository secret named GEMINI_API_KEY.",
      ].join("\n"),
    );
  }
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    for (const version of ["v1beta", "v1"]) {
      try {
        return await geminiOnce(version, prompt);
      } catch (error) {
        lastError = error;
        if (error.retryVersion) continue;
        if (isRetryableGeminiError(error) && attempt < 2) {
          const waitMs = 4000 * (attempt + 1);
          console.log(`Gemini call failed (${error.message}). Retrying in ${waitMs / 1000}s.`);
          await sleep(waitMs);
          break;
        }
        throw error;
      }
    }
  }
  throw lastError;
}

function coverPrompt(post) {
  return [
    "Create one realistic photograph for a blog cover.",
    "Natural light, real places and objects. Not an illustration, not a 3D render, and not a collage.",
    "Do not include any text, letters, numbers, logos, watermarks, or brand names.",
    "Do not copy a known advertisement or another company's photo.",
    `Scene inspired by this topic, without writing the headline: ${post.title}. ${post.excerpt}`,
  ].join(" ");
}

function coverAlt(post) {
  const scene = String(post.excerpt || post.title).replace(/\s+/g, " ").trim();
  const alt = `Photograph: ${scene}`;
  return alt.length > 140 ? `${alt.slice(0, 137)}...` : alt;
}

function renderCovers(map) {
  return `/** Cover images written by scripts/generate-blog-post.mjs. The script rewrites this file. */
export const generatedBlogCovers: Record<
  string,
  { src: string; alt: string; creditId: string; width: number; height: number }
> = ${JSON.stringify(map, null, 2)};
`;
}

function parseCoverMap(text) {
  const match = text.match(/=\s*(\{[\s\S]*\});\s*$/);
  if (!match) throw new Error("Cover registry is not readable. The post was not published.");
  return JSON.parse(match[1]);
}

function loadCoverMap() {
  if (!existsSync(COVERS_PATH)) return {};
  return parseCoverMap(read(COVERS_PATH));
}

function imageBytes(data) {
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  for (const part of parts) {
    if (part.thought) continue;
    const inline = part.inlineData || part.inline_data;
    if (inline?.data) return Buffer.from(inline.data, "base64");
  }
  return null;
}

async function geminiImage(prompt) {
  const model = process.env.GEMINI_IMAGE_MODEL || DEFAULT_IMAGE_MODEL;
  const key = process.env.GEMINI_API_KEY;
  let lastError;
  for (const version of ["v1beta", "v1"]) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/${version}/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseModalities: ["IMAGE"],
            imageConfig: { aspectRatio: "16:9" },
          },
        }),
      },
    );
    const detail = await response.text();
    if (response.status === 404) {
      lastError = new GeminiError(
        `Gemini image model ${model} was not found on ${version}. Set the Actions variable GEMINI_IMAGE_MODEL to a free image model such as gemini-3.1-flash-image.`,
        { retryVersion: true },
      );
      continue;
    }
    if (response.status === 429) {
      throw new GeminiError("The free Gemini image quota is used up. The post was not published, and the next scheduled run will try again.");
    }
    if (!response.ok) {
      throw new GeminiError(
        `Cover image request failed (${response.status}). The post was not published. ${detail.slice(0, 240)}`,
      );
    }
    let data;
    try {
      data = JSON.parse(detail);
    } catch {
      throw new GeminiError("Cover image response was not JSON. The post was not published.");
    }
    const bytes = imageBytes(data);
    if (!bytes) {
      const reason = data.candidates?.[0]?.finishReason || data.promptFeedback?.blockReason || "empty";
      throw new GeminiError(`Gemini returned no cover image (${reason}). The post was not published.`);
    }
    return bytes;
  }
  throw lastError;
}

async function generateCover(post) {
  const dest = path.join(COVER_DIR, `${post.slug}-cover.webp`);
  mkdirSync(COVER_DIR, { recursive: true });
  let bytes;
  try {
    bytes = await geminiImage(coverPrompt(post));
  } catch (error) {
    if (existsSync(dest)) rmSync(dest);
    throw error;
  }
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    throw new Error("sharp is not installed, so the cover could not be saved. Run npm ci before drafting. The post was not published.");
  }
  await sharp(bytes).rotate().resize(COVER_WIDTH, COVER_HEIGHT, { fit: "cover", position: "centre" }).webp({ quality: 82 }).toFile(dest);
  if (!existsSync(dest) || statSync(dest).size < 8000) {
    if (existsSync(dest)) rmSync(dest);
    throw new Error("The cover image was empty. The post was not published.");
  }
  const map = loadCoverMap();
  map[post.slug] = {
    src: `/images/blog/${post.slug}-cover.webp`,
    alt: coverAlt(post),
    creditId: `blog-generated-${post.slug}`,
    width: COVER_WIDTH,
    height: COVER_HEIGHT,
  };
  writeFileSync(COVERS_PATH, renderCovers(map));
  console.log(`Wrote ${path.relative(ROOT, dest)} (${COVER_WIDTH}x${COVER_HEIGHT}).`);
}

function parseModelJson(text) {
  const trimmed = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("The model reply did not contain JSON.");
  return JSON.parse(trimmed.slice(start, end + 1));
}

async function askJson(prompt) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    const text = await gemini(
      attempt === 0 ? prompt : `${prompt}\n\nYour previous reply was not valid JSON. Return only the JSON object.`,
    );
    try {
      return parseModelJson(text);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

function shortDraft(errors) {
  return errors.some((error) => /1,000 to 1,400 words/.test(error) && /found \d+/.test(error) && Number(error.match(/found (\d+)/)?.[1] || 0) < 1000);
}

async function extendShortDraft(post, topic, services, posts, allowed, publishedAt) {
  const words = proseWordCount(post.body);
  const prompt = `${articlePrompt(topic, services, posts, allowed)}

The previous draft was only ${words} words. Keep the same topic and return a full JSON article of 1,150 to 1,300 words.
Add practical sections. Do not pad with repeated sentences. Keep every other rule.

Previous draft JSON:
${JSON.stringify({
    title: post.title,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    relatedServices: post.relatedServices,
    body: post.body,
    faqs: post.faqs,
  })}`;
  const raw = await askJson(prompt);
  return normalizePost(raw, topic, services, allowed, publishedAt);
}

async function proposeTopic(services, posts) {
  const base = proposalPrompt(services, posts);
  let extra = "";
  let lastErrors = ["The topic was not usable."];
  for (let attempt = 0; attempt < 4; attempt++) {
    const raw = await askJson(extra ? `${base}\n\nFix these problems and propose a different topic:\n- ${extra}` : base);
    const topic = normalizeIdea(raw);
    const errors = validateIdea(topic, posts);
    if (!errors.length) return topic;
    lastErrors = errors;
    extra = errors.join("\n- ");
  }
  throw new Error(`Could not propose a fresh topic:\n- ${lastErrors.join("\n- ")}`);
}

async function draftPost(topic, services, posts, allowed, publishedAt) {
  const covered = coveredBy(topic, posts);
  if (covered) {
    throw new Error(`That topic is already covered by "${covered.title}".`);
  }
  const base = articlePrompt(topic, services, posts, allowed);
  let extra = "";
  let lastErrors = ["The draft failed checks."];
  let lastPost = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    let post;
    try {
      if (lastPost && shortDraft(lastErrors)) {
        console.log(`Draft was short (${proseWordCount(lastPost.body)} words). Asking the model to extend it.`);
        post = await extendShortDraft(lastPost, topic, services, posts, allowed, publishedAt);
      } else {
        const prompt = extra ? `${base}\n\nFix these problems and return the full JSON again:\n- ${extra}` : base;
        const raw = await askJson(prompt);
        post = normalizePost(raw, topic, services, allowed, publishedAt);
      }
    } catch (error) {
      if (error instanceof GeminiError) throw error;
      lastErrors = [error.message];
      extra = error.message;
      continue;
    }
    const errors = validatePost(post, posts);
    if (!errors.length) return post;
    lastPost = post;
    lastErrors = errors;
    extra = errors.join("\n- ");
  }
  throw new Error(`Draft failed checks:\n- ${lastErrors.join("\n- ")}`);
}

function publish(result) {
  writeFileSync(RESULT_PATH, `${JSON.stringify(result)}\n`);
  if (!process.env.GITHUB_OUTPUT) return;
  const lines = [`action=${result.action}`];
  if (result.title) lines.push(`title=${result.title.replace(/[\r\n]/g, " ")}`);
  if (result.slug) lines.push(`slug=${result.slug}`);
  if (result.topic) lines.push(`topic=${result.topic}`);
  appendFileSync(process.env.GITHUB_OUTPUT, `${lines.join("\n")}\n`);
}

function writeDraft(post, topics, posts) {
  mkdirSync(GENERATED_DIR, { recursive: true });
  const file = path.join(GENERATED_DIR, `${post.slug}.ts`);
  if (existsSync(file)) {
    throw new Error(`A post for ${post.slug} already exists. Refusing to write it again.`);
  }
  writeFileSync(file, renderModule(post));
  const modules = loadGeneratedPosts()
    .map((item) => ({ ...item, ident: importIdent(item.slug) }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
  writeFileSync(INDEX_PATH, renderIndex(modules));
  const postsNow = [...posts, { slug: post.slug, title: post.title }];
  const remaining = topics.filter((topic) => !coveredBy(topic, postsNow));
  writeFileSync(QUEUE_PATH, renderQueue(remaining));
}

function keySetupMessage() {
  return [
    "GEMINI_API_KEY is not set.",
    "GitHub Models was retired on 30 July 2026, so this workflow uses the free Gemini API.",
    "1. Open https://aistudio.google.com/apikey and create a key. Do not turn on billing.",
    "2. In this repository, go to Settings → Secrets and variables → Actions.",
    "3. Add a repository secret named GEMINI_API_KEY.",
  ].join("\n");
}

async function main(dryRun) {
  const topics = loadQueue();
  const services = loadServices();
  const posts = loadPosts();
  const publishedAt = today();
  const alreadyToday = postOnDate(posts, publishedAt);
  const covered = topics.filter((topic) => coveredBy(topic, posts));
  const available = topics.filter((topic) => !coveredBy(topic, posts));

  if (alreadyToday && !dryRun) {
    console.log(
      `A post dated ${publishedAt} is already on the blog: ${alreadyToday.title} (${alreadyToday.slug}).`,
    );
    console.log("Nothing new will be drafted today. This stops a second post and a repeat run.");
    publish({ action: "skip" });
    return;
  }

  if (dryRun) {
    console.log(`Checked ${posts.length} existing posts and ${topics.length} queued topics.`);
    if (covered.length) console.log(`Already covered, will skip: ${covered.map((topic) => topic.id).join(", ")}`);
    if (available[0]) {
      console.log(`Next topic: ${available[0].title} (${available[0].id})`);
      console.log(`Model: ${process.env.GEMINI_MODEL || DEFAULT_MODEL} on the free Gemini API.`);
      console.log(`A real run also generates a ${COVER_WIDTH}x${COVER_HEIGHT} cover. If that image fails, nothing is published.`);
    } else {
      console.log("The queue has no fresh topic. A real run would ask the model for one tied to our services.");
    }
    if (alreadyToday) {
      console.log(
        `A real run would stop today because ${alreadyToday.slug} is already dated ${publishedAt}.`,
      );
    }
    console.log("Dry run: no API call and no files written.");
    publish({ action: "dry-run" });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    console.error(keySetupMessage());
    process.exitCode = 1;
    return;
  }

  const allowed = allowedPaths(services, posts);
  const candidates = [...available];
  let lastError = null;
  let proposedAttempts = 0;

  while (candidates.length || proposedAttempts < 2) {
    let topic = candidates.shift();
    if (!topic) {
      proposedAttempts += 1;
      console.log("No unused topic is left in the queue. Asking for a new one tied to our services.");
      topic = await proposeTopic(services, posts);
      console.log(`Proposed topic: ${topic.title} (${topic.id})`);
    } else {
      console.log(`Drafting: ${topic.title} (${topic.id})`);
    }

    try {
      const post = await draftPost(topic, services, posts, allowed, publishedAt);
      await generateCover(post);
      writeDraft(post, topics, posts);
      console.log(`Wrote lib/blog-generated/${post.slug}.ts (${proseWordCount(post.body)} words).`);
      publish({ action: "write", title: post.title, slug: post.slug, topic: topic.id });
      return;
    } catch (error) {
      lastError = error;
      if (error instanceof GeminiError) throw error;
      console.log(`Topic ${topic.id} did not produce a publishable draft: ${error.message}`);
    }
  }

  throw lastError || new Error("No publishable draft was produced.");
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function makeValidPost() {
  const sentence =
    "A buyer should agree the scope before an agency starts, and should keep the domain, the repositories, and the ad accounts in their own name. ";
  const body = [
    "Companies that want a first version of a product need a clear scope more than they need a long feature list.",
  ];
  let section = 1;
  while (proseWordCount(body) < 1100) {
    body.push(`## What to decide before section ${section}`);
    body.push(sentence.repeat(8).trim());
    section += 1;
  }
  body.push("LINK:/services/nextjs-development|Next.js development");
  body.push("LINK:/contact|Contact Digitech Solutions");
  let description =
    "What to settle before you ask for a quote on a first product: scope, content, integrations, and how review speed changes the calendar.";
  while (description.length < 130) description += " A written quote follows.";
  description = description.slice(0, 155);
  let excerpt = "Scope, content, and review speed decide a first build. Here is what to prepare before you ask for a quote.";
  while (excerpt.length < 90) excerpt += " Ask early.";
  excerpt = excerpt.slice(0, 180);
  return {
    slug: "mvp-cost-and-timeline",
    title: "What an MVP costs and how long it takes",
    metaTitle: "MVP cost and timeline",
    metaDescription: description,
    excerpt,
    category: "Web development",
    tags: ["MVP", "Web"],
    publishedAt: "2026-12-11",
    readMinutes: Math.max(5, Math.round(proseWordCount(body) / 200)),
    body,
    faqs: [
      {
        question: "What should we prepare before asking for a quote?",
        answer: "Write down who the product is for, what the first version must do, and which systems it has to talk to.",
      },
      {
        question: "Can you name a price before the scope is clear?",
        answer: "No. A useful quote follows a short look at scope, content, and integrations, and it is written down.",
      },
      {
        question: "Does a first version need every feature?",
        answer: "No. Keep the first version to the path a real user must complete, and leave the rest for a later step.",
      },
      {
        question: "Who owns the code and the domain?",
        answer: "You should. The repository, the domain, and the hosting account stay in the company name from the start.",
      },
    ],
    relatedServices: ["full-stack-web-development", "nextjs-development"],
  };
}

function runSelfTest() {
  assert(MAX_META_TITLE === 39, `SEO title budget should be 39, got ${MAX_META_TITLE}`);
  assert(hasWord("storage racks", "rag") === false, "rag must not match inside another word");
  assert(hasWord("Why QA Automation Saves Launch Time", "qa"), "qa should match the QA title");
  assert(
    coveredBy({ id: "outsourcing-qa", coveredIf: [["outsourc", "qa"]] }, [
      { slug: "why-qa-automation-saves-launch-time", title: "Why QA Automation Saves Launch Time" },
    ]) === null,
    "The existing QA article is not the outsourcing topic",
  );
  assert(
    coveredBy({ id: "offshore-vs-local-agency", coveredIf: [["offshore", "local"]] }, [
      { slug: "offshore-vs-local-agency", title: "Something else" },
    ])?.slug === "offshore-vs-local-agency",
    "An existing slug counts as covered",
  );

  const posts = loadPosts();
  const services = loadServices();
  const topics = loadQueue();
  assert(posts.some((post) => post.slug === "local-seo-lahore-businesses"), "Could not read existing blog posts.");
  assert(services.some((service) => service.slug === "nextjs-development"), "Could not read services.");
  assert(services.length >= 16, "Service list looks incomplete.");
  assert(services.some((service) => service.slug === "ai-lead-generation-outreach"), "Lead generation service should be readable.");
  const queued = [
    { id: "offshore-vs-local-agency", coveredIf: [["offshore", "local"]] },
    { id: "hiring-dedicated-developers", coveredIf: [["dedicated", "developer"]] },
  ];
  const samplePosts = [{ slug: "offshore-web-agency-vs-local", title: "Offshore Web Agency vs a Local One" }];
  const nextOpen = queued.find((topic) => !coveredBy(topic, samplePosts));
  assert(nextOpen?.id === "hiring-dedicated-developers", "A covered queued topic should be skipped.");

  for (const topic of topics) {
    const hit = coveredBy(topic, posts);
    if (hit) console.log(`Skipping queued topic ${topic.id}; already covered by ${hit.slug}.`);
  }
  const openTopics = topics.filter((topic) => !coveredBy(topic, posts));
  if (openTopics[0]) {
    assert(!coveredBy(openTopics[0], posts), "The next topic should not already be on the blog.");
  }

  const good = makeValidPost();
  const allowed = allowedPaths(services, posts);
  assert(validatePost(good, posts).length === 0, `Fixture should pass: ${validatePost(good, posts).join("; ")}`);
  const short = { ...good, body: ["Too short.", "LINK:/contact|Contact", "LINK:/blog|Blog"] };
  const shortErrors = validatePost(short, posts);
  assert(shortErrors.some((error) => error.includes("1,000")), "Short drafts must fail.");
  assert(shortDraft(shortErrors), "A short draft should be eligible for an extend retry.");
  assert(!shortDraft(["Title must be 12 to 90 characters."]), "A title error is not a short-draft retry.");
  const priced = { ...good, excerpt: `${good.excerpt.slice(0, 70)} Save 20% now and more.` };
  assert(bannedHit(priced.excerpt), "Percentages must fail.");
  assert(postOnDate(posts, "2026-10-15")?.slug === "local-seo-lahore-businesses", "Could not read post dates.");
  assert(postOnDate([{ slug: "a", title: "A", publishedAt: "2026-12-11" }], "2026-12-11")?.slug === "a", "Same-day post should block.");
  assert(postOnDate([{ slug: "a", title: "A", publishedAt: "2026-12-10" }], "2026-12-11") === null, "Another day should not block.");

  const rendered = renderModule(good);
  assert(rendered.includes(JSON.stringify(good.body[0])), "Rendered module dropped a paragraph.");
  const dir = mkdtempSync(path.join(tmpdir(), "blog-draft-"));
  const file = path.join(dir, "draft.ts");
  try {
    writeFileSync(file, rendered);
    const href = pathToFileURL(file).href;
    execFileSync(
      process.execPath,
      [
        "--experimental-strip-types",
        "--input-type=module",
        "--eval",
        `const mod = await import(${JSON.stringify(href)}); if (mod.slug !== ${JSON.stringify(good.slug)}) process.exit(1); if (mod.body.length < 5) process.exit(2);`,
      ],
      { stdio: "pipe" },
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  const coverSample = renderCovers({
    "example-post": {
      src: "/images/blog/example-post-cover.webp",
      alt: "Photograph of a desk",
      creditId: "blog-generated-example-post",
      width: COVER_WIDTH,
      height: COVER_HEIGHT,
    },
  });
  assert(parseCoverMap(coverSample)["example-post"].width === COVER_WIDTH, "Cover registry should round-trip.");
  assert(coverPrompt(good).includes("Do not include any text"), "Cover prompt must forbid text in the picture.");

  const index = read(INDEX_PATH);
  assert(index.trim() === emptyIndex().trim(), "Empty generated index does not match what the script rewrites.");
  const withModule = renderIndex([{ ident: "examplePost", base: "example-post", slug: "example-post" }]);
  assert(withModule.includes("asPost(examplePost)"), "Index renderer dropped the new post.");
  console.log("Self-test passed.");
}

const args = new Set(process.argv.slice(2));
if (args.has("--self-test")) {
  runSelfTest();
} else {
  main(args.has("--dry-run")).catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
