import { products } from "@/lib/products";
import { SITE_URL } from "@/lib/schema";
import type { MetadataRoute } from "next";

const locales = ["en", "ar", "es", "fr", "pt"] as const;
const defaultLocale = "en";

const blogSlugs = [
  "how-high-pressure-misting-works",
  "high-pressure-vs-low-pressure-misting",
  "outdoor-cooling-for-restaurants-guide",
  "factory-floor-cooling-productivity",
  "how-to-choose-misting-system",
  "misting-system-cost-breakdown",
  // New SEO pages
  "how-misting-systems-work",
  "restaurant-outdoor-cooling-guide",
];

const productCategories = [
  "complete-systems",
  "pump-stations",
  "nozzles-accessories",
  "control-systems",
  "mosquito-systems",
  "water-treatment",
];

const staticPaths = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/factory", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/quality", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/certificates", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/resources", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
  // Applications
  { path: "/applications", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/applications/commercial-hospitality", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/applications/residential", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/applications/agriculture", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/applications/industrial", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/applications/events-sports", priority: 0.7, changeFrequency: "monthly" as const },
  // Problems
  { path: "/problems", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/problems/high-outdoor-temperature", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/problems/mosquito-problems", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/problems/dust-control", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/problems/livestock-heat-stress", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/problems/greenhouse-humidity", priority: 0.7, changeFrequency: "monthly" as const },
];

/**
 * hreflang map for one path: every locale plus x-default pointing at English.
 * Values are absolute so they match the `url` field of each entry.
 */
function languagesFor(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = `${SITE_URL}/${locale}${path}`;
  }
  languages["x-default"] = `${SITE_URL}/${defaultLocale}${path}`;
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  const add = (
    path: string,
    changeFrequency: "weekly" | "monthly" | "yearly",
    priority: number
  ) => {
    const languages = languagesFor(path);
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages },
      });
    }
  };

  // Static pages × locales
  for (const page of staticPaths) {
    add(page.path, page.changeFrequency, page.priority);
  }

  // Product detail pages × locales
  for (const p of products) {
    add(`/products/${p.slug}`, "monthly", 0.7);
  }

  // Product category pages × locales
  for (const cat of productCategories) {
    add(`/products/${cat}`, "monthly", 0.6);
  }

  // Blog pages × locales
  for (const slug of blogSlugs) {
    add(`/blog/${slug}`, "monthly", 0.6);
  }

  return entries;
}
