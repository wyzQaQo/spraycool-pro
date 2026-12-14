import { getProducts, getCategories } from "@/lib/data";
import { BreadcrumbSchema, ItemListSchema } from "@/lib/schema";

/**
 * Server-rendered JSON-LD for a product-category hub.
 *
 * The hub itself is a client component (CategoryPage), so nothing in it can be
 * read by a crawler before hydration. This wrapper runs on the server and
 * emits the two graphs a hub is expected to carry: the ItemList that says
 * "this URL is the index of this product family", and the breadcrumb trail
 * back to /products.
 */
export default async function CategorySchema({
  locale,
  category,
  slug,
  title,
  description,
}: {
  locale: string;
  /** Product["category"] key, e.g. "pump-station". */
  category: string;
  /** URL segment, e.g. "pump-stations". */
  slug: string;
  /** The hub's own H1. */
  title: string;
  description: string;
}) {
  const [products, categories] = await Promise.all([
    getProducts(locale),
    getCategories(locale),
  ]);

  const items = products
    .filter((p) => p.category === category)
    .map((p) => ({ name: p.name, slug: p.slug, description: p.tagline }));

  if (items.length === 0) return null;

  const allLabel = categories.find((c) => c.key === "all")?.label ?? "Products";

  return (
    <>
      <ItemListSchema
        name={title}
        description={description}
        locale={locale}
        items={items}
      />
      <BreadcrumbSchema
        crumbs={[
          { name: "Home", path: `/${locale}` },
          { name: allLabel, path: `/${locale}/products` },
          { name: title, path: `/${locale}/products/${slug}` },
        ]}
      />
    </>
  );
}
