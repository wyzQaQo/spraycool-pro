import type { Metadata } from "next";
import RouteGuide from "@/components/sections/RouteGuide";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Thermometer, Bug, CloudFog, Cow, Plant, ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import ProductTail from "@/components/seo/ProductTail";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions. The copy now lives in the `seo` namespace of each catalog.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/problems",
    title: t.problemsTitle,
    description: t.problemsDesc,
  });
}

const problems_ = (t: any) => [
  {
    title: t("highOutdoorTemperature"),
    description: t("guestsLeaveRevenueDrops"),
    icon: Thermometer,
    href: "/problems/high-outdoor-temperature",
    solves: [t("hotels"), t("restaurants"), t("patios"), t("resorts")],
    color: "red",
  },
  {
    title: t("mosquitoProblems"),
    description: t("eveningDiningRuinedGuest"),
    icon: Bug,
    href: "/problems/mosquito-problems",
    solves: [t("resorts"), t("villas"), t("outdoorVenues"), t("restaurants")],
    color: "orange",
  },
  {
    title: t("dustControl"),
    description: t("airborneDustThreatensWorker"),
    icon: CloudFog,
    href: "/problems/dust-control",
    solves: [t("constructionSites"), t("mines"), t("ports"), t("warehouses")],
    color: "amber",
  },
  {
    title: t("livestockHeatStress"),
    description: t("heatStressReducesMilk"),
    icon: Cow,
    href: "/problems/livestock-heat-stress",
    solves: [t("dairyFarms"), t("poultryOperations"), t("feedlots")],
    color: "rose",
  },
  {
    title: t("greenhouseHumidityControl"),
    description: t("improperHumidityStuntsGrowth"),
    icon: Plant,
    href: "/problems/greenhouse-humidity",
    solves: [t("greenhouses"), t("nurseries"), t("indoorFarms")],
    color: "emerald",
  },
];

export default async function ProblemsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.problemsHub" });
  const tx = await getTranslations({ locale, namespace: "jx.problemsHub" });
  const problems = problems_(tc);
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "painPoints.h1" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4">{h1("hub")}</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{tx("mostCustomersDonT")}<ProductTail picks={["mg-repellent-kit", "mg-mist-pro-x200"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-industrial-complete", "mg-iot-hub"]} lead="start" /></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((problem) => {
              const Icon = problem.icon;
              return (
                <Link
                  key={problem.title}
                  href={problem.href}
                  className={`group glass-card rounded-2xl p-8 border-${problem.color}-500/10 hover:border-${problem.color}-500/25 transition-all duration-500`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-${problem.color}-500/10 border border-${problem.color}-500/20 flex items-center justify-center text-${problem.color}-400 shrink-0`}>
                      <Icon size={28} weight="duotone" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-white group-hover:text-spray-300 transition-colors mb-2">
                        {problem.title}
                      </h2>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {problem.description}
                      </p>
                    </div>
                    <ArrowRight size={24} weight="bold" className="text-gray-600 group-hover:text-spray-400 group-hover:translate-x-1 transition-all duration-300 shrink-0 mt-1" />
                  </div>
                  <div className="flex flex-wrap gap-2 pl-[72px]">
                    {problem.solves.map((s) => (
                      <span key={s} className="text-xs px-3 py-1.5 rounded-full bg-spray-500/5 border border-spray-500/10 text-gray-400">
                        {s}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-400 mb-4">{tx("donTSeeYour")}</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tx("tellUsYourChallenge")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <RouteGuide route="problems" />
      <Footer />
    </>
  );
}
