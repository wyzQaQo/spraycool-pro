import type { MetadataRoute } from "next";

/**
 * AI crawlers are named explicitly rather than left to the `*` group.
 * Several answer engines only honour an explicit group, and a wildcard-only
 * file is ambiguous when a CDN injects its own content-signals block.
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
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Bytespider",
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
