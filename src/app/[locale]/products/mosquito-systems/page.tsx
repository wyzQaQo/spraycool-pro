import type { Metadata } from "next";
import CategoryPage from "@/components/sections/CategoryPage";
import { getProducts } from "@/lib/data";
import CategorySchema from "@/components/seo/CategorySchema";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions on this route.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/products/mosquito-systems",
    title: t.hubMosquitoTitle,
    description: t.hubMosquitoDesc,
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const products = await getProducts(locale);
  const ty = await getTranslations({ locale, namespace: "resid.catMosquito" });
  // The hub H1 was a hard-coded English literal, so /es, /ar and /fr all
  // announced an English heading. The label now comes from the locale bundle.
  const t = await getTranslations({ locale, namespace: "products.categories" });
  const title = t("mosquito");

  return (
    <>
      {/* ItemList + BreadcrumbList, server-rendered so they are in the
          initial HTML rather than behind hydration. */}
      <CategorySchema
        locale={locale}
        category="accessories"
        slug="mosquito-systems"
        title={title}
        description={ty("programmableMosquitoMistingSystems")}
      />
      <CategoryPage title={title} subtitle={ty("automatedBotanicalRepellentInjection")} category="accessories" guideRoute="mosquito-systems" products={products} />
    </>
  );
}
