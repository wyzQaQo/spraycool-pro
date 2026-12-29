import type { Metadata } from "next";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { getProducts } from "@/lib/data";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import DataCenterShowcase from "@/components/sections/DataCenterShowcase";
import ApplicationsPreview from "@/components/sections/ApplicationsPreview";
import ProblemsPreview from "@/components/sections/ProblemsPreview";
import Technology from "@/components/sections/Technology";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "",
    title: t.homeTitle,
    description: t.homeDesc,
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const products = await getProducts(locale);

  return (
    <>
      <Navbar />
      <Hero />
      <DataCenterShowcase products={products} />
      <ApplicationsPreview />
      <ProblemsPreview />
      <Technology />
      <CTA />
      <Footer />
    </>
  );
}
