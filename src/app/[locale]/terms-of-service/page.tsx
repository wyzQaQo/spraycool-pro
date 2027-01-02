import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { getTranslations } from "next-intl/server";
import ProductTail from "@/components/seo/ProductTail";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/terms-of-service",
    title: t.termsTitle,
    description: t.termsDesc,
  });
}


export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tx = await getTranslations({ locale, namespace: "jx.terms" });
  const t = await getTranslations({ locale, namespace: "terms" });

  return (
    <>
      <Navbar />
      <section className="pt-28 pb-20 bg-deep-950">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-3xl font-bold text-white mb-8">{t("title")}</h1>
          <div className="text-gray-300 space-y-6 text-sm leading-relaxed">
            <p>{tx("theseTermsOfService")}<ProductTail picks={["mg-mist-pro-x200", "mg-pro-1500"]} /></p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("websiteUse")}</h2>
            <p>{tx("contentOnThisWebsite")}<ProductTail picks={["mg-industrial-complete", "mg-iot-hub"]} lead="start" /></p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("intellectualProperty")}</h2>
            <p>{tx("allContentTrademarksAnd")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("productSales")}</h2>
            <p>{tx("allProductSalesAre")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("quotationsAndOrderConfirmation")}</h2>
            <p>{tx("aQuotationIsValid")}</p>
            <p>{tx("pricesAreQuotedEx")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("warrantyAndClaims")}</h2>
            <p>{tx("equipmentIsWarrantedAgainst")}</p>
            <p>{tx("claimsMustBeNotified")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("exportCompliance")}</h2>
            <p>{tx("productsAreSuppliedSubject")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("limitationOfLiability")}</h2>
            <p>{tx("100CoolingShallNotBe")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("governingLaw")}</h2>
            <p>{tx("theseTermsAreGoverned")}</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
