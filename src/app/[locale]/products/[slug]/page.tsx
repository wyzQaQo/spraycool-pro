import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getProducts, getCategories } from "@/lib/data";
import { ProductSchema, BreadcrumbSchema } from "@/lib/schema";
import { buildSlugMetadata } from "@/lib/page-metadata";
import ProductDetailClient from "./ProductDetailClient";

const CATEGORY_HUB: Record<string, string> = {
  "datacenter-precooling": "datacenter-precooling",
  "pump-station": "pump-stations",
  "misting-system": "complete-systems",
  control: "control-systems",
  accessories: "nozzles-accessories",
};

export async function generateStaticParams() {
  const products = await getProducts("en");
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const products = await getProducts(locale);
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};

  return buildSlugMetadata({
    locale,
    prefix: "/products",
    slug,
    title: `${product.name} | 100mist.com`,
    description: product.answer_lead ?? product.description,
    ogImage: product.mainImage || undefined,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const allProducts = await getProducts(locale);
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const categories = await getCategories(locale);
  const categoryLabel =
    categories.find((c) => c.key === product.category)?.label ?? product.category;

  return (
    <>
      <ProductSchema
        product={product}
        locale={locale}
        categoryLabel={categoryLabel}
        keywords={product.features.slice(0, 6)}
      />
      <BreadcrumbSchema
        crumbs={[
          { name: "Home", path: `/${locale}` },
          { name: "Products", path: `/${locale}/products` },
          {
            name: categoryLabel,
            path: `/${locale}/products/${CATEGORY_HUB[product.category] ?? ""}`,
          },
          { name: product.name, path: `/${locale}/products/${product.slug}` },
        ]}
      />
      <ProductDetailClient product={product} allProducts={allProducts} />
    </>
  );
}
