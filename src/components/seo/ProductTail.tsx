"use client";

import { Fragment } from "react";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { PRODUCT_NAMES } from "@/lib/product-anchors";

/**
 * Appends a short lead-in sentence with inline links to REAL product detail
 * pages, using each product's own localized name as anchor text.
 *
 * Rendered inside an existing paragraph so the paragraph itself carries the
 * product links (first / second paragraph rule). Unknown slugs are dropped.
 */

type LeadKey = "see" | "specify" | "start";

const LEAD: Record<LeadKey, Record<string, string>> = {
  see: { en: "See the", ar: "اطّلع على", es: "Vea el", fr: "Voir le", pt: "Veja o" },
  specify: { en: "Specify the", ar: "اختر", es: "Especifique el", fr: "Spécifiez le", pt: "Especifique o" },
  start: { en: "Start with the", ar: "ابدأ بـ", es: "Empiece por el", fr: "Commencez par le", pt: "Comece pelo" },
};

const CONN: Record<"and" | "or", Record<string, string>> = {
  and: { en: "and the", ar: "و", es: "y el", fr: "et le", pt: "e o" },
  or: { en: "or the", ar: "أو", es: "o el", fr: "ou le", pt: "ou o" },
};

export default function ProductTail({
  picks,
  lead = "see",
  join = "and",
}: {
  picks: string[];
  lead?: LeadKey;
  join?: "and" | "or";
}) {
  const locale = useLocale();
  const items = picks.filter((s) => PRODUCT_NAMES[s]);
  if (items.length === 0) return null;
  const leadText = LEAD[lead]?.[locale] ?? LEAD[lead].en;
  const conn = CONN[join]?.[locale] ?? CONN[join].en;
  return (
    <span>
      {" "}
      {leadText}{" "}
      {items.map((slug, i) => (
        <Fragment key={slug}>
          {i > 0 && <span> {conn} </span>}
          <Link
            href={`/products/${slug}`}
            className="text-spray-400 hover:text-spray-300 underline decoration-spray-500/40 underline-offset-2"
          >
            {PRODUCT_NAMES[slug][locale] ?? PRODUCT_NAMES[slug].en}
          </Link>
        </Fragment>
      ))}
      .
    </span>
  );
}
