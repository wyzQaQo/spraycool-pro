import type { Metadata } from "next";
import { getIndustryBySlug, getIndustries } from "@/lib/data";
import { buildSlugMetadata } from "@/lib/page-metadata";
import IndustryDetailClient from "./IndustryDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const industry = await getIndustryBySlug(locale, slug);
  if (!industry) return {};

  return buildSlugMetadata({
    locale,
    prefix: "/industries",
    slug,
    title: `${industry.name} Misting Systems — Cooling, Dust & Mosquito Control | 100Cooling`,
    description: industry.hero,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const industry = await getIndustryBySlug(locale, slug);
  if (!industry) return null;
  const allIndustries = await getIndustries(locale);
  return <IndustryDetailClient industry={industry} allIndustries={allIndustries} />;
}
