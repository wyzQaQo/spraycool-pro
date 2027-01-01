import type { Metadata } from "next";
import CategoryPage from "@/components/sections/CategoryPage";
import { getProducts } from "@/lib/data";
import CategorySchema from "@/components/seo/CategorySchema";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";

const SUBTITLES: Record<string, string> = {
  en: "70–100 bar adiabatic fogging skids, 316L ruby-nozzle condenser manifolds, and < 15 µS/cm RO+UV water treatment built to cut air-cooled chiller peak power by 15–28%.",
  ar: "وحدات رذاذ أديباتي بضغط 70–100 بار ومشعبات فولاذية 316L بفوهات ياقوتية وتحلية RO أقل من 15 µS/cm لخفض استهلاك طاقة مبردات مراكز البيانات بنسبة 15–28%.",
  es: "Skids adiabáticos de 70–100 bar, colectores 316L con boquillas de rubí y ósmosis RO < 15 µS/cm diseñados para reducir la potencia pico de chillers en un 15–28 %.",
  fr: "Skids adiabatiques 70–100 bar, rampes inox 316L à buses rubis et osmose RO < 15 µS/cm conçus pour réduire la puissance pointe des chillers de 15–28\u202f%.",
  pt: "Skids adiabáticos de 70–100 bar, coletores 316L com bicos de rubi e osmose RO < 15 µS/cm projetados para reduzir a potência de pico dos chillers em 15–28%.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { t } = seo(locale);
  const seoRec = t as Record<string, string>;
  return buildPageMetadata({
    locale,
    path: "/products/datacenter-precooling",
    title: seoRec.hubDataCenterTitle || "Data Center Chiller Adiabatic Pre-Cooling | 100mist",
    description: seoRec.hubDataCenterDesc || SUBTITLES.en,
    ogImage: "/images/products/dc-adiabatic-skid.webp",
  });
}

export default async function DataCenterPreCoolingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const products = await getProducts(locale);
  const t = await getTranslations({ locale, namespace: "products.categories" });
  const title = t("datacenterPrecooling");
  const subtitle = SUBTITLES[locale] ?? SUBTITLES.en;

  return (
    <>
      <CategorySchema
        locale={locale}
        category="datacenter-precooling"
        slug="datacenter-precooling"
        title={title}
        description={subtitle}
      />
      <CategoryPage
        title={title}
        subtitle={subtitle}
        category="datacenter-precooling"
        guideRoute="datacenter-precooling"
        products={products}
      />
    </>
  );
}
