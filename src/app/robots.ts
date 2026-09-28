import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// AI search and answer engines, named explicitly so it's unambiguous that
// NegiFlow wants to be read, cited and recommended by them (AI SEO). The
// catch-all "*" rule would already allow them; listing them makes the
// intent visible to crawlers and site checkers, and gives one place to
// opt a specific bot out later. /llms.txt is the curated summary for them.
const AI_CRAWLERS = [
  // OpenAI: training, ChatGPT search, and user-initiated browsing
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic: training, Claude search, and user-initiated fetches
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini / AI Overviews grounding, and Apple Intelligence
  "Google-Extended",
  "Applebot-Extended",
  // Others that feed AI answers
  "Amazonbot",
  "meta-externalagent",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
