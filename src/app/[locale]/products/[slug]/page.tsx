import type { Metadata } from "next";
import { getProducts, getCategories } from "@/lib/data";
import { ProductSchema, BreadcrumbSchema } from "@/lib/schema";
import { buildSlugMetadata } from "@/lib/page-metadata";
import ProductDetailClient from "./ProductDetailClient";

/**
 * Category key -> hub URL segment, so the breadcrumb points at the hub that
 * actually lists this product instead of the generic /products index.
 * "accessories" has three hubs; the product's own category page is the
 * nozzles hub, which is where every accessories product is rendered.
 */
const CATEGORY_HUB: Record<string, string> = {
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
    // Product name + the spec that makes it findable, not a slogan.
    title: `${product.name} — ${product.tagline} | 100Cooling`,
    description: product.answer_lead ?? product.description,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const allProducts = await getProducts(locale);
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) return null;

  const categories = await getCategories(locale);
  const categoryLabel =
    categories.find((c) => c.key === product.category)?.label ?? product.category;

  return (
    <>
      {/* Product JSON-LD is emitted from the server component so it lands in
          the initial HTML rather than a client-side script payload. */}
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
