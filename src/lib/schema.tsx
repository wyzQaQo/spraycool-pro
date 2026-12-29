export const SITE_URL = "https://100mist.com";

export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "100Cooling",
          alternateName: "100Mist",
          legalName: "Yangguo Trade LLC",
          url: SITE_URL,
          logo: `${SITE_URL}/logo.svg`,
          description:
            "Industrial high-pressure misting systems for data center chiller adiabatic pre-cooling, outdoor cooling, dust suppression, and automated mosquito control.",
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
            telephone: "+1-786-408-2951",
            contactType: "sales",
            email: "sales@100mist.com",
            availableLanguage: ["English", "Arabic", "Spanish", "French", "Portuguese"],
          },
        }),
      }}
    />
  );
}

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
  product?: {
    name: string;
    description: string;
    images: string[];
    mainImage: string;
    slug: string;
    features: string[];
  };
  locale?: string;
  categoryLabel?: string;
  keywords?: string[];
}) {
  name = product?.name ?? name ?? "High-Pressure Misting System";
  description = product?.description ?? description ?? "Industrial high-pressure misting and adiabatic cooling equipment";
  images = product?.images ?? images;
  image = product?.mainImage ?? image;
  const imageUrls = (images?.length ? images : image ? [image] : ["/images/products/mg-pro-1500-pump.webp"])
    .filter(Boolean)
    .map((url) => (url.startsWith("http") ? url : `${SITE_URL}${url}`));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name,
          description,
          ...(categoryLabel ? { category: categoryLabel } : {}),
          ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
          ...(product?.slug && locale ? { url: `${SITE_URL}/${locale}/products/${product.slug}` } : {}),
          image: imageUrls,
          subjectOf: imageUrls.map((contentUrl) => ({
            "@type": "ImageObject",
            contentUrl,
            name,
            caption: `${name} product photograph`,
          })),
          brand: { "@type": "Brand", name: "100Cooling" },
          manufacturer: { "@type": "Organization", name: "Yangguo Trade LLC", url: SITE_URL },
        }),
      }}
    />
  );
}

export function BreadcrumbSchema({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, position) => ({
            "@type": "ListItem",
            position: position + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path}`,
          })),
        }),
      }}
    />
  );
}

export function ItemListSchema({
  name,
  description,
  locale,
  items,
}: {
  name: string;
  description: string;
  locale: string;
  items: { name: string; slug: string; description: string }[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name,
          description,
          itemListElement: items.map((item, position) => ({
            "@type": "ListItem",
            position: position + 1,
            url: `${SITE_URL}/${locale}/products/${item.slug}`,
            name: item.name,
            description: item.description,
          })),
        }),
      }}
    />
  );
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
