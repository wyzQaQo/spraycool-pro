import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FAQSection from "@/components/sections/FAQSection";
import {
  Barn, ArrowRight, CheckCircle, Plant, Drop, Cow,
} from "@phosphor-icons/react/dist/ssr";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions. The copy now lives in the `seo` namespace of each catalog.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/applications/agriculture",
    title: t.appAgricultureTitle,
    description: t.appAgricultureDesc,
  });
}

const subApplications_ = (t: any) => [
  {
    title: t("greenhouseMisting"),
    description: t("maintainOptimalTemperatureAnd"),
    benefits: [t("preciseHumidityControl"), t("temperatureReductionUpTo"), t("reducedWaterUsageVs")],
  },
  {
    title: t("livestockCooling"),
    description: t("heatStressReducesMilk"),
    benefits: [t("improvedMilkProduction"), t("reducedHeatRelatedMortality"), t("betterFeedConversionRatios")],
  },
  {
    title: t("poultryFarmCooling"),
    description: t("poultryAreEspeciallySusceptible"),
    benefits: [t("lowerMortalityRatesIn"), t("improvedEggProductionConsistency"), t("betterWeightGainIn")],
  },
];

export default async function AgriculturePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tz = await getTranslations({ locale, namespace: "resid2.agriculture" });
  const tc = await getTranslations({ locale, namespace: "pages.applications.agriculture" });
  const tx = await getTranslations({ locale, namespace: "jx.agriculture" });
  const tf = await getTranslations({ locale, namespace: "libfaq.agriculture" });
  // Built from the catalog: the shared English array rendered verbatim
  // on /ar, /es and /fr under a translated heading.
  const faqs = Array.from({ length: 4 }, (_, i) => ({
    question: tf(`q${i + 1}`),
    answer: tf(`a${i + 1}`),
  }));
  const subApplications = subApplications_(tc);
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "applications.h1" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/applications" className="hover:text-spray-400 transition-colors">{tz("applications")}</Link>
            <ArrowRight size={14} />
            <span className="text-gray-400">{tz("agriculture")}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-medium tracking-wider mb-6">
                <Barn size={14} weight="fill" />{tz("aGRICULTURE")}</div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("agriculture")}</h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">{tx("precisionMistingSystemsFor")}<ProductTail picks={["mg-mist-pro-x200"]} /></p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tx("requestAFarmAssessment")}<ArrowRight size={18} weight="bold" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "20%", label: tz("moreMilk") },
                { value: "10°C", label: tz("tempDrop") },
                { value: "40%", label: tz("lessWater") },
                { value: "24/7", label: tz("operation") },
              ].map((s) => (
                <div key={s.label} className="glass-card-strong rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-spray-400 mb-1">{s.value}</div>
                  <div className="text-gray-400 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-8">{tx("agriculturalSolutions")}</h2>
            <div className="space-y-6">
              {subApplications.map((app, i) => (
                <div key={app.title} className="glass-card rounded-2xl p-6 md:p-8 border-spray-500/10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-lg font-bold shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{app.title}</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-4 pl-14">{app.description}{i === 0 && <ProductTail picks={["mg-nozzle-c150", "mg-iot-hub"]} lead="start" />}</p>
                  <div className="pl-14 flex flex-wrap gap-3">
                    {app.benefits.map((b) => (
                      <span key={b} className="inline-flex items-center gap-1.5 text-sm text-emerald-400">
                        <CheckCircle size={14} weight="fill" />{b}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-8">{tx("whyFarmsChoose100cooling")}</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="glass-card rounded-2xl p-6 text-center">
              <Cow size={32} className="text-emerald-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-2">{tx("animalWelfare")}</h3>
              <p className="text-gray-400 text-sm">{tx("reduceHeatStressAnd")}</p>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <Plant size={32} className="text-emerald-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-2">{tx("cropOptimization")}</h3>
              <p className="text-gray-400 text-sm">{tx("maintainIdealGreenhouseConditions")}</p>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <Drop size={32} className="text-emerald-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-2">{tx("waterEfficient")}</h3>
              <p className="text-gray-400 text-sm">{tx("fineMistDropletsMaximize")}</p>
            </div>
          </div>

          {/* FAQ Section */}
          <FAQSection title={tc("agriculturalMistingSystemFaqs")} faqs={faqs} accentColor="emerald" />

          {/* CTA */}
          <div className="text-center glass-card-strong rounded-2xl p-10 border-spray-500/20">
            <h2 className="text-3xl font-bold tracking-tighter text-white mb-4">{tx("optimizeYourFarmOr")}</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tz("requestAFarmAssessment")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
