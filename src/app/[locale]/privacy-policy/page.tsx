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
    path: "/privacy-policy",
    title: t.privacyTitle,
    description: t.privacyDesc,
  });
}


export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tx = await getTranslations({ locale, namespace: "jx.privacy" });
  // The legal H1 was an English literal on all four locales.
  const t = await getTranslations({ locale, namespace: "privacy" });

  return (
    <>
      <Navbar />
      <section className="pt-28 pb-20 bg-deep-950">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-3xl font-bold text-white mb-8">{t("title")}</h1>
          <p className="text-gray-400 mb-4">{tx("lastUpdatedJune2026")}</p>
          <div className="text-gray-300 space-y-6 text-sm leading-relaxed">
            <p>{tx("100CoolingWeOurOr")}<ProductTail picks={["mg-mist-pro-x200", "mg-pro-1500"]} /></p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("informationWeCollect")}</h2>
            <p>{tx("weCollectInformationYou")}<ProductTail picks={["mg-industrial-complete", "mg-iot-hub"]} lead="start" /></p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("howWeUseYour")}</h2>
            <p>{tx("weUseYourInformation")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("dataProtection")}</h2>
            <p>{tx("weImplementIndustryStandard")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("cookies")}</h2>
            <p>{tx("ourWebsiteUsesCookies")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("yourRights")}</h2>
            <p>{tx("youMayRequestAccess")}</p>
            <h2 className="text-white text-lg font-semibold mt-8 mb-3">{tx("contact")}</h2>
            <p>{tx("forPrivacyRelatedInquiries")}</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
