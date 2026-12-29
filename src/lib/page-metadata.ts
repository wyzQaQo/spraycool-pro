import type { Metadata } from "next";
import { locales, defaultLocale, type Locale } from "@/i18n/config";
import en from "../../messages/en/common.json";
import ar from "../../messages/ar/common.json";
import es from "../../messages/es/common.json";
import fr from "../../messages/fr/common.json";
import pt from "../../messages/pt/common.json";

/**
 * Per-locale metadata helper enforcing absolute HTTPS canonicals,
 * bidirectional hreflang maps with x-default, and markets.json length caps
 * (<= 60 chars title, <= 155 chars description for en/ar/es/fr/pt).
 */

const MESSAGES: Record<Locale, typeof en> = { en, ar, es, fr, pt };

type Seo = typeof en.seo;

export function seo(locale: string) {
  const loc: Locale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
  return { loc, t: MESSAGES[loc].seo as Seo };
}

const SITE_URL = "https://100mist.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// Strict everyinfra/seo-skills markets.json thresholds for en, ar, es, fr, pt
const TITLE_MAX = 60;
const DESC_MAX = 155;

/** Trim at a word boundary so SERP titles and descriptions never cut mid-word. */
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s|,–—:-]+$/, "");
}

/**
 * Complete bidirectional hreflang map with absolute HTTPS URLs and x-default
 * pointing to the English canonical equivalent.
 */
function languages(path: string): Record<string, string> {
  const entries = locales.map((l) => [l, `${SITE_URL}/${l}${path}`] as const);
  return {
    ...Object.fromEntries(entries),
    "x-default": `${SITE_URL}/${defaultLocale}${path}`,
  };
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  ogImage,
}: {
  locale: string;
  /** Path after the locale segment, with a leading slash; "" for the homepage. */
  path: string;
  title: string;
  description: string;
  ogImage?: string;
}): Metadata {
  const { loc } = seo(locale);
  const url = `${SITE_URL}/${loc}${path}`;
  const t = clamp(title, TITLE_MAX);
  const d = clamp(description, DESC_MAX);
  const imageUrl = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${SITE_URL}${ogImage}`
    : DEFAULT_OG_IMAGE;

  return {
    title: t,
    description: d,
    alternates: {
      canonical: url,
      languages: languages(path),
    },
    openGraph: {
      type: "website",
      url,
      title: t,
      description: d,
      siteName: "100Cooling | 100mist.com",
      locale: loc,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: t }],
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [imageUrl],
    },
  };
}

export function buildSlugMetadata({
  locale,
  prefix,
  slug,
  title,
  description,
  type = "website",
  publishedTime,
  ogImage,
}: {
  locale: string;
  /** "/products", "/blog", "/industries". */
  prefix: string;
  slug: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
  ogImage?: string;
}): Metadata {
  const { loc } = seo(locale);
  const path = `${prefix}/${slug}`;
  const url = `${SITE_URL}/${loc}${path}`;
  const t = clamp(title, TITLE_MAX);
  const d = clamp(description, DESC_MAX);
  const imageUrl = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${SITE_URL}${ogImage}`
    : DEFAULT_OG_IMAGE;

  return {
    title: t,
    description: d,
    alternates: {
      canonical: url,
      languages: languages(path),
    },
    openGraph: {
      type,
      url,
      title: t,
      description: d,
      siteName: "100Cooling | 100mist.com",
      locale: loc,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: t }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [imageUrl],
    },
  };
}
