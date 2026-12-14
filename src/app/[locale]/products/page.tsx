import { getProducts, getCategories } from "@/lib/data";
import ProductsClient from "./ProductsClient";
import { ItemListSchema, BreadcrumbSchema } from "@/lib/schema";

import { buildPageMetadata, seo } from "@/lib/page-metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/products",
    title: t.productsTitle,
    description: t.productsDesc,
  });
}


export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const products = await getProducts(locale);
  const categories = await getCategories(locale);
  const { t } = seo(locale);

  // The /products hub was the only product-surface URL on the site emitting no
  // structured data at all — just the site-wide Organization. Crawlers reading
  // this URL could not tell it was the index of the product catalogue, so the
  // ItemList (what is listed here) and the breadcrumb trail (where it sits) are
  // emitted server-side, matching what the per-category hubs already do.
  const items = products.map((p) => ({
    name: p.name,
    slug: p.slug,
    description: p.tagline,
  }));

  return (
    <>
      <ItemListSchema
        name={t.productsTitle}
        description={t.productsDesc}
        locale={locale}
        items={items}
      />
      <BreadcrumbSchema
        crumbs={[
          { name: "Home", path: `/${locale}` },
          { name: t.productsTitle, path: `/${locale}/products` },
        ]}
      />
      <ProductsClient products={products} categories={categories} />
    </>
  );
}
