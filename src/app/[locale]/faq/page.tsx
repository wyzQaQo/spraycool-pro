import type { Metadata } from "next";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import Page from "./PageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/faq",
    title: t.faqTitle,
    description: t.faqDesc,
  });
}

export default Page;
