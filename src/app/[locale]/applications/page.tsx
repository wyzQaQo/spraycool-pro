import type { Metadata } from "next";
import RouteGuide from "@/components/sections/RouteGuide";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Buildings, House, Barn, Factory, Trophy, ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import ProductTail from "@/components/seo/ProductTail";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions. The copy now lives in the `seo` namespace of each catalog.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/applications",
    title: t.applicationsTitle,
    description: t.applicationsDesc,
  });
}

const categories_ = (t: any) => [
  {
    title: "Commercial & Hospitality",
    description: t("keepGuestsComfortableAt"),
    icon: Buildings,
    href: "/applications/commercial-hospitality",
    items: [t("hotelCoolingSystems"), t("resortCoolingSystems"), t("restaurantPatioCooling"), t("beachClubCooling"), t("themeParkCooling")],
  },
  {
    title: "Residential",
    description: t("transformYourBackyardPatio"),
    icon: House,
    href: "/applications/residential",
    items: [t("backyardMistingSystems"), t("patioCoolingSystems"), t("gardenCoolingSolutions")],
  },
  {
    title: "Agriculture",
    description: t("protectLivestockFromHeat"),
    icon: Barn,
    href: "/applications/agriculture",
    items: [t("greenhouseMisting"), t("livestockCooling"), t("poultryFarmCooling")],
  },
  {
    title: "Industrial",
    description: t("suppressAirborneDustAt"),
    icon: Factory,
    href: "/applications/industrial",
    items: [t("dustSuppressionSystems"), t("constructionSiteDustControl"), t("warehouseCooling")],
  },
  {
    title: "Events & Sports",
    description: t("coolStadiumsOutdoorEvent"),
    icon: Trophy,
    href: "/applications/events-sports",
    items: [t("stadiumCooling"), t("outdoorEventCooling"), t("golfCourseCooling")],
  },
];

export default async function ApplicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.applications" });
  const tx = await getTranslations({ locale, namespace: "jx.applications" });
  const categories = categories_(tc);
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "applications.h1" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4">
              {h1("hub")}
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{tx("everyOutdoorEnvironmentHas")}<ProductTail picks={["mg-mist-pro-x200", "mg-industrial-complete"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-pro-1500", "mg-iot-hub"]} lead="start" /></p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  href={cat.href}
                  className="group glass-card-strong rounded-2xl p-8 border-spray-500/10 hover:border-spray-500/30 transition-all duration-500"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-spray-500/10 border border-spray-500/20 flex items-center justify-center text-spray-400">
                      <Icon size={28} weight="duotone" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-white group-hover:text-spray-300 transition-colors mb-2">
                        {cat.title}
                      </h2>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <ArrowRight
                      size={24}
                      weight="bold"
                      className="text-gray-600 group-hover:text-spray-400 group-hover:translate-x-1 transition-all duration-300 shrink-0 mt-1"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 pl-[72px]">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-3 py-1.5 rounded-full bg-spray-500/5 border border-spray-500/10 text-gray-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-400 mb-4">{tx("notSureWhichApplication")}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors"
            >{tx("requestAFreeAssessment")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <RouteGuide route="applications" />
      <Footer />
    </>
  );
}
