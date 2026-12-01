import type { MetadataRoute } from "next";
import { DOMAIN } from "@/lib/seo";

// Search engines and AI assistants are welcome. A summary for language models lives at /llms.txt
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot", "DuckAssistBot", "meta-externalagent", "Amazonbot", "MistralAI-User", "cohere-ai", "YouBot", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI_BOTS, allow: "/" }], sitemap: `${DOMAIN}/sitemap.xml`, host: DOMAIN };
}
