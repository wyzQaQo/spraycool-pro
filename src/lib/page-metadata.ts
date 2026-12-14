import type { Metadata } from "next";
import { locales, defaultLocale, type Locale } from "@/i18n/config";
import en from "../../messages/en/common.json";
import ar from "../../messages/ar/common.json";
import es from "../../messages/es/common.json";
import fr from "../../messages/fr/common.json";
import pt from "../../messages/pt/common.json";

/**
 * Per-locale metadata for the static routes.
 *
 * The locale layout sets `canonical: "/"` for every page, so without a
 * route-level `generateMetadata` each sub-page declares itself a duplicate of
 * the homepage and drops out of the index. Every page therefore states its own
 * canonical and its own hreflang set.
 */

const MESSAGES: Record<Locale, typeof en> = { en, ar, es, fr, pt };

type Seo = typeof en.seo;

export function seo(locale: string) {
  const loc: Locale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
  return { loc, t: MESSAGES[loc].seo as Seo };
}

const SITE_URL = "https://100mist.com";

/**
 * Default social card, generated from the outdoor-installation product shot.
 * No page on this site emitted og:image (0 of 180 measured), so every share on
 * LinkedIn, WhatsApp or X rendered as a bare text link.
 */
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const TITLE_MAX = 65;
const DESC_MAX = 165;

/** Trim at a word boundary; Google truncates mid-word otherwise. */
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s|,–—-]+$/, "");
}

/** hreflang map for a path that is identical across locales (`/about`, …). */
function languages(path: string) {
  return Object.fromEntries(
    locales.map((l) => [l, `${SITE_URL}/${l}${path}`])
  );
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  /** Path after the locale segment, with a leading slash; "" for the homepage. */
  path: string;
  title: string;
  description: string;
}): Metadata {
  const { loc } = seo(locale);
  const url = `${SITE_URL}/${loc}${path}`;
  const t = clamp(title, TITLE_MAX);
  const d = clamp(description, DESC_MAX);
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
      siteName: "100Cooling",
      locale: loc,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

/**
 * Metadata for a page that exists only under a slug, e.g. a blog article or a
 * product: the canonical is the article itself, and the hreflang set points at
 * the same slug in every locale.
 */
export function buildSlugMetadata({
  locale,
  prefix,
  slug,
  title,
  description,
  type = "website",
  publishedTime,
}: {
  locale: string;
  /** "/products", "/blog", "/industries". */
  prefix: string;
  slug: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const { loc } = seo(locale);
  const path = `${prefix}/${slug}`;
  const url = `${SITE_URL}/${loc}${path}`;
  const t = clamp(title, TITLE_MAX);
  const d = clamp(description, DESC_MAX);
  return {
    title: t,
    description: d,
    alternates: { canonical: url, languages: languages(path) },
    openGraph: {
      type,
      url,
      title: t,
      description: d,
      siteName: "100Cooling",
      locale: loc,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
