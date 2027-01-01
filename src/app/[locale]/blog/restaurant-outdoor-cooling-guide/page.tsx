import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Storefront,
  ArrowRight,
  CheckCircle,
  CurrencyDollar,
  ChartLineUp,
  Clock,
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
    path: "/blog/restaurant-outdoor-cooling-guide",
    title: t.blogRestaurantTitle,
    description: t.blogRestaurantDesc,
  });
}

// Module scope cannot call a hook, so the labels are bound inside the page.
const revenueStats_ = (t: any) => [
  { value: "30-60%", label: t("revenueIncrease") },
  { value: "2-4 hrs", label: t("extendedHours") },
  { value: "90%", label: t("lessEnergyVsAc") },
  { value: "6-12 mo", label: t("roiPayback") },
];

const caseStudies_ = (t: any) => [
  {
    name: t("seasideGrillMiamiFl"),
    challenge: t("outdoorDiningDropped80"),
    solution: t("32NozzleHighPressure"),
    result: t("outdoorSeatingRevenueFully"),
  },
  {
    name: t("cactusBistroPhoenixAz"),
    challenge: t("110FSummerTemperatures"),
    solution: t("48NozzleSystemWith"),
    result: t("patioNowOperates6"),
  },
  {
    name: t("harborRooftopBarDubai"),
    challenge: t("middleEastSummer45"),
    solution: t("64NozzleSystemWith"),
    result: t("extendedSeasonBy3"),
  },
];

export default async function RestaurantCoolingGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tz = await getTranslations({ locale, namespace: "resid2.restaurantGuide" });
  const tc = await getTranslations({ locale, namespace: "pages.blog.restaurantGuide" });
  const tx = await getTranslations({ locale, namespace: "jx.restaurantGuide" });
  const revenueStats = revenueStats_(tx);
  const tf = await getTranslations({ locale, namespace: "libfaq.restaurant" });
  // Built from the catalog: the shared English array rendered verbatim on
  // /ar, /es and /fr under a translated heading.
  const faqs = Array.from({ length: 4 }, (_, i) => ({
    question: tf(`q${i + 1}`),
    answer: tf(`a${i + 1}`),
  }));
  const caseStudies = caseStudies_(tc);
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "blog.postH1" });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: tc("restaurantOutdoorCoolingGuide"),
            description:
              tc("howRestaurantsUseHigh"),
            author: { "@type": "Organization", name: "100Cooling" },
            publisher: { "@type": "Organization", name: "100Cooling" },
            datePublished: "2026-01-10",
            dateModified: "2026-06-07",
          }),
        }}
      />
      <FAQSchema questions={faqs} />
      <Navbar />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/blog" className="hover:text-spray-400 transition-colors">{tz("blog")}</Link>
            <ArrowRight size={14} />
            <Link href="/applications" className="hover:text-spray-400 transition-colors">{tz("applications")}</Link>
            <ArrowRight size={14} />
            <span className="text-gray-400">{tx("restaurantCooling")}</span>
          </div>

          {/* Hero */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-spray-500/20 bg-spray-500/5 text-spray-400 text-xs font-medium tracking-wider mb-6">
            <Storefront size={14} weight="fill" />{tx("rESTAURANTBarCooling")}</div>
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("restaurant-outdoor-cooling-guide")}</h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-3xl">{tx("whenTemperaturesExceed32")}<ProductTail picks={["mg-mist-pro-x200", "mg-iot-hub"]} /></p>

          {/* Revenue Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {revenueStats.map((s) => (
              <div key={s.label} className="glass-card-strong rounded-2xl p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-spray-400 mb-1">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>

          {/* The Problem Section */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-6">{tx("the50000Problem")}</h2>
            <div className="glass-card rounded-2xl p-6 md:p-8 border-spray-500/10 mb-6">
              <p className="text-gray-400 leading-relaxed mb-4">{tx("outdoorDiningIsThe")}<ProductTail picks={["mg-mist-pro-x200"]} lead="start" /></p>
              <p className="text-gray-400 leading-relaxed mb-4">
                <strong className="text-white">{tx("theDataIsStark")}</strong>{tx("forEvery1C")}</p>
              <p className="text-gray-400 leading-relaxed">{tx("fansHelpButOnly")}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                tc("outdoorSeatingDrops60"),
                tc("averageLoss8001"),
                tc("fansJustMoveHot"),
                tc("guestsLeaveWithin20"),
                tc("negativeReviewsSpikeDuring"),
                tc("competitorsWithCoolingCapture"),
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="text-red-400 mt-1 shrink-0">×</span>
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* How Misting Solves It */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-6">{tx("howHighPressureMisting")}</h2>
            <div className="glass-card-strong rounded-2xl p-6 md:p-8 border-spray-500/20 mb-6">
              <p className="text-gray-400 leading-relaxed mb-4">{tx("highPressureMisting150")}</p>
              <p className="text-gray-400 leading-relaxed mb-4">
                <strong className="text-white">{tx("whyNoWettingMatters")}</strong>{" "}
                {tx("noWettingExplainer")}
              </p>
              <p className="text-gray-400 leading-relaxed">{tx("smartControllersAutomateOperation")}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                tc("815CInstant"),
                tc("zeroWetSurfacesFood"),
                tc("4060IncreaseIn"),
                tc("extendedOperatingHoursBy"),
                tc("automatedWeatherBasedScheduling"),
                tc("90LessEnergyCost"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-spray-400">
                  <CheckCircle size={16} weight="fill" />
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* System Options */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-8">{tx("restaurantMistingSystemOptions")}</h2>
            <div className="space-y-6">
              {[
                {
                  title: tc("mistingLineSystemsMost"),
                  description:
                    tc("stainlessSteelTubingRuns"),
                  bestFor: tc("permanentPatioInstallationsPergolas"),
                  investment: "$15,000 - $25,000",
                },
                {
                  title: tc("mistingFanSystems"),
                  description:
                    tc("combinesHighPressureMisting"),
                  bestFor: tc("openPatiosWithoutOverhead"),
                  investment: "$8,000 - $18,000",
                },
                {
                  title: tc("portableMistingTowers"),
                  description:
                    tc("freestandingTowersWithBuilt"),
                  bestFor: tc("seasonalPatiosTemporaryOutdoor"),
                  investment: "$5,000 - $12,000",
                },
              ].map((opt, i) => (
                <div key={opt.title} className="glass-card rounded-2xl p-6 md:p-8 border-spray-500/10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-spray-500/10 border border-spray-500/20 flex items-center justify-center text-spray-400 text-lg font-bold shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{opt.title}</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-4 pl-14">{opt.description}</p>
                  <div className="pl-14 grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="text-gray-500">
                      <span className="text-gray-400">{tx("bestFor")}</span>
                      {opt.bestFor}
                    </div>
                    <div className="text-gray-500">
                      <span className="text-gray-400">Investment: </span>
                      <span className="text-spray-400 font-semibold">{opt.investment}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ROI Section */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-6">{tx("rOIAnalysisWhenDoes")}</h2>
            <div className="glass-card-strong rounded-2xl p-6 md:p-8 border-spray-500/20">
              <p className="text-gray-400 leading-relaxed mb-4">
                <strong className="text-white">{tx("typicalScenario")}</strong>{tx("100SeatRestaurant40")}</p>
              <div className="bg-deep-900 rounded-xl p-5 mb-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500">{tx("additionalDailyCovers40")}</div>
                    <div className="text-white font-semibold text-lg">{tz("24CoversNight")}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">{tx("additionalDailyRevenue24")}</div>
                    <div className="text-spray-400 font-semibold text-lg">$1,080/night</div>
                  </div>
                  <div>
                    <div className="text-gray-500">{tx("monthlySummerRevenueJune")}</div>
                    <div className="text-white font-semibold text-lg">$129,600</div>
                  </div>
                  <div>
                    <div className="text-gray-500">{tx("systemCostMidSize")}</div>
                    <div className="text-red-400 font-semibold text-lg">$22,000</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                <strong className="text-spray-400">{tx("paybackPeriod2045")}</strong>{" "}
                {tx("pureProfitExplainer")}
              </p>
            </div>
          </section>

          {/* Case Studies */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-8">{tx("realRestaurantInstallationsBefore")}</h2>
            <div className="space-y-6">
              {caseStudies.map((cs) => (
                <div key={cs.name} className="glass-card rounded-2xl p-6 md:p-8 border-spray-500/10">
                  <h3 className="text-xl font-bold text-white mb-4">{cs.name}</h3>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-500 mb-1">{tz("challenge")}</div>
                      <div className="text-gray-400">{cs.challenge}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">{tz("solution")}</div>
                      <div className="text-gray-400">{cs.solution}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">{tz("result")}</div>
                      <div className="text-spray-400 font-semibold">{cs.result}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <FAQSection title={tc("restaurantPatioCoolingFaq")} faqs={faqs} accentColor="spray" />

          {/* CTA */}
          <div className="text-center glass-card-strong rounded-2xl p-10 md:p-12 border-spray-500/20 mt-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("readyToReclaimYour")}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">{tx("ourEngineeringTeamWill")}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors"
            >{tx("requestAFreeVenue")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
