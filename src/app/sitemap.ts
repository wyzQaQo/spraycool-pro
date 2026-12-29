import { products } from "@/lib/products";
import { industries } from "@/lib/industries";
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
  "how-misting-systems-work",
  "restaurant-outdoor-cooling-guide",
];

const productCategories = [
  "datacenter-precooling",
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
 * Bidirectional hreflang map for one path: every supported overseas locale plus
 * x-default pointing at the English canonical URL (strictly no zh).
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

  for (const page of staticPaths) {
    add(page.path, page.changeFrequency, page.priority);
  }

  for (const p of products) {
    add(`/products/${p.slug}`, "monthly", p.category === "datacenter-precooling" ? 0.85 : 0.7);
  }

  for (const cat of productCategories) {
    add(`/products/${cat}`, "monthly", cat === "datacenter-precooling" ? 0.85 : 0.6);
  }

  for (const ind of industries) {
    add(`/industries/${ind.slug}`, "monthly", 0.65);
  }

  for (const slug of blogSlugs) {
    add(`/blog/${slug}`, "monthly", 0.6);
  }

  return entries;
}
