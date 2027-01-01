import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Drop, ArrowRight, CheckCircle, Gear, Gauge, Pipe,
} from "@phosphor-icons/react/dist/ssr";
import FAQSection from "@/components/sections/FAQSection";
import { FAQSchema } from "@/lib/schema";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions on this route.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/blog/how-misting-systems-work",
    title: t.blogMistingTitle,
    description: t.blogMistingDesc,
  });
}

const steps_ = (t: any) => [
  {
    icon: Pipe,
    title: t("1MultiStageWater"),
    description:
      t("rawWaterPassesThrough"),
  },
  {
    icon: Gear,
    title: t("2HighPressurePump"),
    description:
      t("a55Kw"),
  },
  {
    icon: Drop,
    title: t("3CeramicNozzleAtomization"),
    description:
      t("waterEntersEach0"),
  },
  {
    icon: Gauge,
    title: t("4FlashEvaporation5"),
    description:
      t("dropletsOf515"),
  },
  {
    icon: CheckCircle,
    title: t("5SmartIotControl"),
    description:
      t("theIotHubControls"),
  },
];

const comparisons_ = (t: any, tx: any) => [
  { factor: t("operatingPressure"), low: "30-60 PSI", mid: "100-250 PSI", high: "1000-1500 PSI (100Cooling)" },
  { factor: t("dropletSize"), low: "50-200 microns", mid: "20-50 microns", high: t("515MicronsFlash") },
  { factor: t("surfaceWetting"), low: t("heavyPuddlesForm"), mid: t("moderateFurnitureDamp"), high: t("zeroCompletelyDry") },
  { factor: t("coolingEffect"), low: "1-3°C", mid: "3-8°C", high: "8-15°C (industrial-grade)" },
  { factor: t("waterConsumption"), low: tx("waterHigh"), mid: tx("waterMid"), high: tx("waterLow") },
  { factor: t("nozzleClogging"), low: "Frequent", mid: "Occasional", high: t("rareCeramic5Stage") },
];

export default async function HowMistingWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.blog.howMistingWorks" });
  const tx = await getTranslations({ locale, namespace: "jx.howMistingWorks" });
  const tf = await getTranslations({ locale, namespace: "libfaq.general" });
  // Built from the catalog: the shared English array rendered verbatim on
  // /ar, /es and /fr under a translated heading.
  const faqs = Array.from({ length: 10 }, (_, i) => ({
    question: tf(`q${i + 1}`),
    answer: tf(`a${i + 1}`),
  }));
  const steps = steps_(tc);
  const comparisons = comparisons_(tc, tx);
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "blog.postH1" });

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: tc("howHighPressureMisting"),
            description:
              tc("technicalGuideExplainingThe"),
            author: { "@type": "Organization", name: "100Cooling" },
            publisher: { "@type": "Organization", name: "100Cooling" },
            datePublished: "2026-01-15",
            dateModified: "2026-06-07",
          }),
        }}
      />
      <FAQSchema questions={faqs} />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/blog" className="hover:text-spray-400 transition-colors">
              Blog
            </Link>
            <ArrowRight size={14} />
            <span className="text-gray-400">{tx("technicalGuide")}</span>
          </div>

          {/* Hero */}
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-spray-500/20 bg-spray-500/5 text-spray-400 text-xs font-medium tracking-wider mb-6">
              <Drop size={14} weight="fill" />{tx("tECHNICALGuide")}</div>
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("how-misting-systems-work")}</h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-3xl">{tx("theScienceIsSimple")}<ProductTail picks={["mg-mist-pro-x200", "mg-pro-1500"]} /></p>
            <div className="flex flex-wrap gap-4">
              <div className="glass-card rounded-xl px-5 py-3 flex items-center gap-3">
                <Drop size={20} className="text-spray-400" />
                <div>
                  <div className="text-white font-semibold text-sm">{tx("150BarPressure")}</div>
                  <div className="text-gray-500 text-xs">{tx("2175PsiPump")}</div>
                </div>
              </div>
              <div className="glass-card rounded-xl px-5 py-3 flex items-center gap-3">
                <Gauge size={20} className="text-spray-400" />
                <div>
                  <div className="text-white font-semibold text-sm">{tx("515Microns")}</div>
                  <div className="text-gray-500 text-xs">{tx("flashEvaporation")}</div>
                </div>
              </div>
              <div className="glass-card rounded-xl px-5 py-3 flex items-center gap-3">
                <CheckCircle size={20} className="text-spray-400" />
                <div>
                  <div className="text-white font-semibold text-sm">{tx("zeroWetting")}</div>
                  <div className="text-gray-500 text-xs">{tx("surfacesStayDry")}</div>
                </div>
              </div>
            </div>
          </div>

          {/* The Science */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">{tx("theScienceOfEvaporative")}</h2>
            <div className="glass-card-strong rounded-2xl p-8 border-spray-500/20 mb-8">
              <p className="text-gray-400 leading-relaxed mb-4">
                {tx("evaporativeCoolingWorksOn")}{" "}
                <strong className="text-white">2,257 kJ (537 kcal)</strong>{tx("ofHeatEnergy")}<ProductTail picks={["mg-mist-pro-x200"]} lead="start" /></p>
              <p className="text-gray-400 leading-relaxed mb-4">{tx("theCoolingEfficiencyDepends")}</p>
              <p className="text-gray-400 leading-relaxed">
                The <strong className="text-white">{tx("sweetSpotIs5")}</strong>{tx("smallEnoughToFlash")}</p>
            </div>
          </section>

          {/* Step by Step */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">{tx("howAHighPressure")}</h2>
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="glass-card rounded-2xl p-6 md:p-8 border-spray-500/10"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-spray-500/10 border border-spray-500/20 flex items-center justify-center text-spray-400 text-lg font-bold shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        {step.icon && (
                          <step.icon size={20} className="text-spray-400" />
                        )}
                        <h3 className="text-xl font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="text-gray-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pressure Comparison */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">{tx("highPressureVsLow")}</h2>
            <div className="glass-card-strong rounded-2xl p-8 border-spray-500/20 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-spray-500/20">
                    <th className="text-left text-gray-400 pb-3 pr-4">{tx("factor")}</th>
                    <th className="text-center text-red-400 pb-3 px-4">{tx("lowPressure3060")}</th>
                    <th className="text-center text-amber-400 pb-3 px-4">{tx("midPressure100250")}</th>
                    <th className="text-center text-spray-400 pb-3 pl-4">{tx("highPressure10001500")}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row) => (
                    <tr key={row.factor} className="border-b border-white/5">
                      <td className="py-3 pr-4 text-gray-300 font-medium">{row.factor}</td>
                      <td className="py-3 px-4 text-gray-400 text-center">{row.low}</td>
                      <td className="py-3 px-4 text-gray-400 text-center">{row.mid}</td>
                      <td className="py-3 pl-4 text-spray-300 text-center font-medium">{row.high}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-sm mt-4">{tx("100CoolingOperatesAt150")}</p>
          </section>

          {/* Key Components */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">{tx("keyComponentsOfA")}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: tc("highPressurePumpStation"),
                  specs: [tc("150BarMaxPressure"), tc("55KwVfd"), tc("316LSsPumpHead"), tc("ip65Weatherproof"), tc("modbusRtuTcp")],
                },
                {
                  title: tc("ceramicNozzles015mm"),
                  specs: [tc("yTZPZirconiaCeramic"), tc("antiClogDesign"), tc("515MicronDroplets"), tc("004012"), tc("5000HourLifespan")],
                },
                {
                  title: tc("316LStainlessSteelTubing"),
                  specs: [tc("952mmOdStandard"), tc("uVResistantOuterLayer"), tc("quickConnectFittings"), tc("500mPerPump"), tc("25YearDesignLife")],
                },
                {
                  title: tc("5StageFiltrationSystem"),
                  specs: ["50 → 20 → 5 → 1 → 0.5 μm", tc("automaticBackwash"), tc("filterClogAlarm"), tc("rOUvOptional"), tc("protectsNozzles")],
                },
                {
                  title: tc("ioTControlHub"),
                  specs: [tc("weatherBasedScheduling"), tc("zoneControlUpTo"), tc("mobileAppManagement"), tc("temperatureHumiditySensors"), tc("4GRemoteMonitoring")],
                },
                {
                  title: tc("dosingPumpMosquitoControl"),
                  specs: [tc("peristalticPumpDesign"), tc("055L"), tc("botanicalRepellentReady"), tc("programmableScheduling"), tc("ePARegisteredFormulas")],
                },
              ].map((comp) => (
                <div key={comp.title} className="glass-card rounded-2xl p-6 border-spray-500/10">
                  <h3 className="text-lg font-bold text-white mb-3">{comp.title}</h3>
                  <ul className="space-y-2">
                    {comp.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-sm text-gray-400">
                        <CheckCircle size={14} weight="fill" className="text-spray-400 mt-0.5 shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <FAQSection title={tc("mistingSystemFaq")} faqs={faqs} accentColor="spray" />

          {/* CTA */}
          <div className="text-center glass-card-strong rounded-2xl p-10 md:p-12 border-spray-500/20 mt-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("readyToExperienceProfessional")}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">{tx("ourEngineeringTeamWill")}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors"
            >{tx("requestAFreeEngineering")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
