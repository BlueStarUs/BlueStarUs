/**
 * Guard: the chatbot (and the pages it links to) must never send a visitor to the
 * 75-minute Strategy Consultation booking page. That link is shared privately after
 * the Initial Consultation.
 *
 *   npm run chat:check-links
 *
 * Fails (exit 1) if any knowledge page points anywhere other than a page on this site
 * or the Initial Consultation, or if any blog post a "Learn more" link can open still
 * contains a Strategy Consultation booking link after rendering.
 */

import { BLOG_POSTS } from "@/lib/blogs-data";
import { SUCCESS_STORIES } from "@/lib/stories-data";
import { buildKnowledgePages } from "@/lib/chatbot/knowledge";
import { isSafeChatLink, isStrategyBookingUrl, rewriteLegacyBookingLinks } from "@/lib/links";

const problems: string[] = [];

const pages = buildKnowledgePages({ blogs: BLOG_POSTS, stories: SUCCESS_STORIES });
for (const page of pages) {
  if (!isSafeChatLink(page.resource)) problems.push(`knowledge page ${page.id}: unsafe link ${page.resource}`);
  const text = page.sections.map((s) => s.text).join("\n");
  if (isStrategyBookingUrl(text)) problems.push(`knowledge page ${page.id}: text contains a Strategy Consultation link`);
}

for (const post of BLOG_POSTS) {
  if (isStrategyBookingUrl(post.contentHtml ?? "")) {
    problems.push(`blog ${post.slug}: stored HTML contains a Strategy Consultation link`);
  }
  if (isStrategyBookingUrl(rewriteLegacyBookingLinks(post.contentHtml ?? ""))) {
    problems.push(`blog ${post.slug}: rendered HTML would still contain a Strategy Consultation link`);
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ ${pages.length} knowledge pages and ${BLOG_POSTS.length} blog posts: no Strategy Consultation links.`);
