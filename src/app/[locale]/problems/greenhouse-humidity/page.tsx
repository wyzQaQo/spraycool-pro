import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Plant, ArrowRight, CheckCircle, Barn } from "@phosphor-icons/react/dist/ssr";
import FAQSection from "@/components/sections/FAQSection";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions on this route.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/problems/greenhouse-humidity",
    title: t.probGreenhouseTitle,
    description: t.probGreenhouseDesc,
  });
}

export default async function GreenhousePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.problems.greenhouseHumidity" });
  const tx = await getTranslations({ locale, namespace: "jx.greenhouseHumidity" });
  const tf = await getTranslations({ locale, namespace: "libfaq.agriculture" });
  // Built from the catalog: the shared English array rendered verbatim
  // on /ar, /es and /fr under a translated heading.
  const faqs = Array.from({ length: 4 }, (_, i) => ({
    question: tf(`q${i + 1}`),
    answer: tf(`a${i + 1}`),
  }));
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "painPoints.h1" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/problems" className="hover:text-spray-400 transition-colors">{tx("problemsWeSolve")}</Link>
            <ArrowRight size={14} />
            <span className="text-gray-400">{tx("greenhouseHumidityControl")}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-medium tracking-wider mb-6">
            <Plant size={14} weight="fill" />{tx("pROBLEMGreenhouseConditions")}</div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("greenhouse-humidity")}</h1>

          <p className="text-gray-400 text-lg leading-relaxed mb-10">{tx("greenhouseTemperaturesCanSpike")}<ProductTail picks={["mg-mist-pro-x200", "mg-nozzle-c150"]} /></p>

          <div className="glass-card rounded-2xl p-6 md:p-8 border-emerald-500/10 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("theProblem")}</h2>
            <ul className="space-y-3">
              {[
                tc("temperatureSpikesCauseHeat"),
                tc("lowHumidityIncreasesTranspiration"),
                tc("highHumidityEncouragesFungal"),
                tc("inconsistentConditionsStuntGrowth"),
                tc("traditionalCoolingIsEnergy"),
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-400">
                  <span className="text-emerald-400 mt-1 shrink-0">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card-strong rounded-2xl p-6 md:p-8 border-spray-500/20 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("the100coolingSolution")}</h2>
            <p className="text-gray-400 leading-relaxed mb-6">{tx("ourHighPressureMisting")}<ProductTail picks={["mg-iot-hub", "mg-pro-1500"]} lead="start" /></p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                tc("preciseTemperatureAndHumidity"),
                tc("upTo10C"),
                tc("reducesFungalDiseasePressure"),
                tc("sensorTriggeredAutomatedOperation"),
                tc("uses40LessWater"),
                tc("compatibleWithExistingGreenhouse"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-spray-400">
                  <CheckCircle size={16} weight="fill" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">{tx("whereThisSolutionWorks")}</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[tc("vegetableGreenhouses"), tc("flowerNurseries"), tc("hydroponicFarms"), tc("seedlingPropagation"), tc("researchFacilities"), tc("indoorVerticalFarms")].map((item) => (
              <div key={item} className="glass-card rounded-2xl p-4 text-center">
                <h3 className="text-white font-semibold text-sm">{item}</h3>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <FAQSection title={tc("greenhouseHumidityFaq")} faqs={faqs} accentColor="emerald" />

          <div className="text-center glass-card-strong rounded-2xl p-10 border-spray-500/20">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("optimizeYourGreenhouseClimate")}</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tx("requestGreenhouseAssessment")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
