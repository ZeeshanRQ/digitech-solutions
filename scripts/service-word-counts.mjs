import { serviceContentBySlug, countServicePageWords } from "../lib/service-content/index.ts";

for (const [slug, content] of Object.entries(serviceContentBySlug)) {
  console.log(`${slug}\t${countServicePageWords(content)}`);
}