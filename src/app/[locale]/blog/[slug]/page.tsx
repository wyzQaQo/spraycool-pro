import type { Metadata } from "next";
import { getBlogArticles } from "@/lib/data";
import { buildSlugMetadata } from "@/lib/page-metadata";
import BlogDetailClient from "./BlogDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const articles = await getBlogArticles(locale);
  const post = articles[slug];
  if (!post) return {};

  // Excerpts are written as one-line teasers for the blog index (30-64 chars),
  // so using them verbatim as the meta description left 21 article pages below
  // the 70-character floor. Fall back to the article's opening prose, which is
  // the part a searcher would actually be scanning for.
  const description =
    post.excerpt.length >= 110 ? post.excerpt : openingParagraph(post.content);

  return buildSlugMetadata({
    locale,
    prefix: "/blog",
    slug,
    title: `${post.title} | 100Cooling`,
    description,
    type: "article",
    publishedTime: post.date,
  });
}

/** First substantive paragraph of the markdown body, trimmed to a sentence. */
function openingParagraph(content: string): string {
  content = content.replace(/<InlineProductLink[^>]*\/>/g, "");
  const para = content
    .split("\n\n")
    .map((b) => b.replace(/^#+\s*/, "").replace(/\*\*/g, "").trim())
    .find((b) => b.length >= 120 && !b.startsWith("-"));
  if (!para) return content.slice(0, 160);
  // Keep taking sentences until the result clears the 70-character description
  // floor. Cutting at the first ". " was enough for English, whose opening
  // sentence runs long, but the Arabic articles open with a short one — "…بشكل
  // روتيني." — which produced a 68-character description on an otherwise
  // complete page.
  const sentences = para.split(/(?<=\.)\s+/);
  let out = "";
  for (const s of sentences) {
    if (out && out.length + s.length > 160) break;
    out = out ? `${out} ${s}` : s;
    if (out.length >= 110) break;
  }
  return out.length >= 70 ? out : para;
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const articles = await getBlogArticles(locale);
  const post = articles[slug];
  if (!post) return null;

  return <BlogDetailClient slug={slug} articles={articles} />;
}
