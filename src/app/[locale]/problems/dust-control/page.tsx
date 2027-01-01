import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CloudFog, ArrowRight, CheckCircle, Factory } from "@phosphor-icons/react/dist/ssr";
import FAQSection from "@/components/sections/FAQSection";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions on this route.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/problems/dust-control",
    title: t.probDustTitle,
    description: t.probDustDesc,
  });
}

export default async function DustControlPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.problems.dustControl" });
  const tx = await getTranslations({ locale, namespace: "jx.dustControl" });
  const tf = await getTranslations({ locale, namespace: "libfaq.industrial" });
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
            <span className="text-gray-400">{tx("dustControl")}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs font-medium tracking-wider mb-6">
            <CloudFog size={14} weight="fill" />{tx("pROBLEMAirborneDust")}</div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("dust-control")}</h1>

          <p className="text-gray-400 text-lg leading-relaxed mb-6">{tx("airborneSilicaAndParticulate")}<ProductTail picks={["mg-industrial-complete", "mg-pro-1500"]} /></p>
          {locale === "en" && (
            <p className="text-gray-400 leading-relaxed mb-10">For <strong className="text-white">dust control for the transportation industry</strong>, the same high-pressure misting approach can be evaluated around material handling, bulk storage and transfer points. <Link href="/applications/industrial" className="text-spray-400 hover:text-spray-300">See industrial dust suppression applications</Link> or <Link href="/contact" className="text-spray-400 hover:text-spray-300">send the site details for an assessment</Link>.<ProductTail picks={["mg-industrial-complete", "mg-iot-hub"]} lead="start" /></p>
          )}

          <div className="glass-card rounded-2xl p-6 md:p-8 border-amber-500/10 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("theProblem")}</h2>
            <ul className="space-y-3">
              {[
                tc("oSHAAndEpaRegulations"),
                tc("traditionalWaterSpraysCreate"),
                tc("workerRespiratoryIllnessAnd"),
                tc("communityComplaintsAndNegative"),
                tc("projectDelaysDueTo"),
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-400">
                  <span className="text-amber-400 mt-1 shrink-0">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card-strong rounded-2xl p-6 md:p-8 border-spray-500/20 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("the100coolingSolution")}</h2>
            <p className="text-gray-400 leading-relaxed mb-6">{tx("highPressureMistingCreates")}<ProductTail picks={["mg-industrial-complete", "mg-nozzle-c150"]} lead="start" /></p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                tc("upTo90Dust"),
                tc("oSHACompliantAirQuality"),
                tc("7090LessWater"),
                tc("portableTowerSystemsAvailable"),
                tc("noMuddyGroundConditions"),
                tc("worksOnDemolitionAnd"),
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
            {[tc("constructionSites"), tc("miningOperations"), tc("materialHandling"), tc("demolitionSites"), tc("rockCrushing"), tc("bulkStorage")].map((item) => (
              <div key={item} className="glass-card rounded-2xl p-4 text-center">
                <h3 className="text-white font-semibold text-sm">{item}</h3>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <FAQSection title={tc("dustControlFaq")} faqs={faqs} accentColor="amber" />

          <div className="text-center glass-card-strong rounded-2xl p-10 border-spray-500/20">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("needDustControlFor")}</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tx("requestDustSuppressionQuote")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
