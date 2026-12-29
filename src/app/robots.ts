import type { MetadataRoute } from "next";

/**
 * Explicit AI search & citation crawlers alongside wildcard rules.
 * Aligns with everyinfra/seo-skills market guidance (including Mistral Vibe search/user bots).
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-User",
  "MistralAI-Index",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: "https://100mist.com/sitemap.xml",
    host: "https://100mist.com",
  };
}
