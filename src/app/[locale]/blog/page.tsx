import type { Metadata } from "next";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import Page from "./PageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/blog",
    title: t.blogTitle,
    description: t.blogDesc,
  });
}

export default Page;
