import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Thermometer, ArrowRight, CheckCircle, Buildings, House, Storefront } from "@phosphor-icons/react/dist/ssr";
import FAQSection from "@/components/sections/FAQSection";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions on this route.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/problems/high-outdoor-temperature",
    title: t.probHeatTitle,
    description: t.probHeatDesc,
  });
}

export default async function HighTempPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.problems.highTemperature" });
  const tx = await getTranslations({ locale, namespace: "jx.highTemperature" });
  const tf = await getTranslations({ locale, namespace: "libfaq.general" });
  // Built from the catalog: the shared English array rendered verbatim
  // on /ar, /es and /fr under a translated heading.
  const faqs = Array.from({ length: 10 }, (_, i) => ({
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
            <span className="text-gray-400">{tx("highOutdoorTemperature")}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-medium tracking-wider mb-6">
            <Thermometer size={14} weight="fill" />{tx("pROBLEMHighOutdoorTemperature")}</div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("high-outdoor-temperature")}</h1>

          <p className="text-gray-400 text-lg leading-relaxed mb-6">{tx("whenOutdoorTemperaturesExceed")}<ProductTail picks={["mg-mist-pro-x200", "mg-iot-hub"]} /></p>
          {locale === "en" && (
            <p className="text-gray-400 leading-relaxed mb-10">If you are comparing <strong className="text-white">how to make a patio feel cooler</strong>, start with the space, climate, wind exposure and operating goal rather than a one-size-fits-all device. Our <Link href="/applications/commercial-hospitality" className="text-spray-400 hover:text-spray-300">hospitality cooling applications</Link> and <Link href="/products/complete-systems" className="text-spray-400 hover:text-spray-300">complete misting systems</Link> show the main design paths.<ProductTail picks={["mg-mist-pro-x200", "mg-iot-hub"]} lead="start" /></p>
          )}

          {/* The Problem */}
          <div className="glass-card rounded-2xl p-6 md:p-8 border-red-500/10 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("theProblem")}</h2>
            <ul className="space-y-3">
              {[
                tc("openAirSpacesConstantly"),
                tc("fansJustBlowHot"),
                tc("guestsLeaveEarlyReducing"),
                tc("seasonalRevenueLimitationsOutdoor"),
                tc("competitorsWithCoolingSystems"),
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-400">
                  <span className="text-red-400 mt-1 shrink-0">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* The Solution */}
          <div className="glass-card-strong rounded-2xl p-6 md:p-8 border-spray-500/20 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("the100coolingSolution")}</h2>
            <p className="text-gray-400 leading-relaxed mb-6">{tx("our150BarHigh")}<ProductTail picks={["mg-pro-1500", "mg-nozzle-c150"]} lead="start" /></p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                tc("815CInstant"),
                tc("zeroWetSurfacesOr"),
                tc("invisibleToGuestsJust"),
                tc("90LessEnergyThan"),
                tc("worksInFullyOpen"),
                tc("smartSchedulingViaIot"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-spray-400">
                  <CheckCircle size={16} weight="fill" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Applications */}
          <h2 className="text-2xl font-bold text-white mb-6">{tx("whereThisSolutionWorks")}</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            <Link href="/applications/commercial-hospitality" className="glass-card rounded-2xl p-5 text-center hover:border-spray-500/30 transition-colors">
              <Buildings size={28} className="text-spray-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold text-sm">{tx("hotelsResorts")}</h3>
            </Link>
            <Link href="/applications/commercial-hospitality" className="glass-card rounded-2xl p-5 text-center hover:border-spray-500/30 transition-colors">
              <Storefront size={28} className="text-spray-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold text-sm">{tx("restaurantsBars")}</h3>
            </Link>
            <Link href="/applications/residential" className="glass-card rounded-2xl p-5 text-center hover:border-spray-500/30 transition-colors">
              <House size={28} className="text-spray-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold text-sm">{tx("residentialPatios")}</h3>
            </Link>
          </div>

          {/* FAQ */}
          <FAQSection title={tc("outdoorCoolingFaq")} faqs={faqs} accentColor="spray" />

          {/* CTA */}
          <div className="text-center glass-card-strong rounded-2xl p-10 border-spray-500/20">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("readyToCoolYour")}</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tx("requestAFreeAssessment")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
