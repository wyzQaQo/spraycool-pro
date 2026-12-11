import type { Metadata } from "next";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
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

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ApplicationsPreview />
      <ProblemsPreview />
      <Technology />
      <CTA />
      <Footer />
    </>
  );
}
