export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "100Cooling",
          legalName: "Yangguo Trade LLC",
          url: "https://100mist.com",
          description:
            "Industrial-grade high-pressure misting systems for outdoor cooling, dust suppression, and mosquito control. Serving resorts, hotels, agriculture, and industrial facilities worldwide.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "30 N Gould St Ste N",
            addressLocality: "Sheridan",
            addressRegion: "WY",
            postalCode: "82801",
            addressCountry: "US",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+8617843803954",
            contactType: "sales",
            email: "sales@100mist.com",
          },
          sameAs: ["https://www.linkedin.com/company/100cooling"],
        }),
      }}
    />
  );
}

export const SITE_URL = "https://100mist.com";

export function ProductSchema({
  name,
  description,
  image,
  images,
  product,
  locale,
  categoryLabel,
  keywords,
}: {
  name?: string;
  description?: string;
  image?: string;
  images?: string[];
  product?: { name: string; description: string; images: string[]; mainImage: string; slug: string; features: string[] };
  locale?: string;
  categoryLabel?: string;
  keywords?: string[];
}) {
  name = product?.name ?? name ?? "Misting product";
  description = product?.description ?? description ?? "Outdoor misting and cooling product";
  images = product?.images ?? images;
  image = product?.mainImage ?? image;
  const imageUrls = (images?.length ? images : image ? [image] : ["/images/products/pump-station.png"])
    .map((url) => url.startsWith("http") ? url : `https://100mist.com${url}`);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name,
          description,
          image: imageUrls,
          subjectOf: imageUrls.map((contentUrl) => ({
            "@type": "ImageObject",
            contentUrl,
            name,
            caption: `${name} product image`,
          })),
          brand: { "@type": "Brand", name: "100Cooling" },
          manufacturer: { "@type": "Organization", name: "Yangguo Trade LLC" },
        }),
      }}
    />
  );
}

export function BreadcrumbSchema({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, position) => ({ "@type": "ListItem", position: position + 1, name: crumb.name, item: `${SITE_URL}${crumb.path}` })),
  }) }} />;
}

export function ItemListSchema({ name, description, locale, items }: {
  name: string; description: string; locale: string; items: { name: string; slug: string; description: string }[];
}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "ItemList", name, description,
    itemListElement: items.map((item, position) => ({ "@type": "ListItem", position: position + 1, url: `${SITE_URL}/${locale}/products/${item.slug}`, name: item.name, description: item.description })),
  }) }} />;
}

export function FAQSchema({
  questions,
}: {
  questions: { question: string; answer: string }[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map((q) => ({
            "@type": "Question",
            name: q.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: q.answer,
            },
          })),
        }),
      }}
    />
  );
}
