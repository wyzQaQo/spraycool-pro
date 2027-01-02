"use client";

import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import { FAQSchema } from "@/lib/schema";
import { useTranslations } from "next-intl";
import ProductTail from "@/components/seo/ProductTail";
import type { Industry } from "@/lib/industries";

// Real product pages linked from paragraph 1 (hero) and paragraph 2 (challenge)
// of each industry page.
const INDUSTRY_LINK_PICKS: Record<string, { p1: string[]; p2: string[] }> = {
  "resorts-hotels": { p1: ["mg-mist-pro-x200"], p2: ["mg-iot-hub", "mg-nozzle-c150"] },
  "restaurants-bars": { p1: ["mg-mist-pro-x200"], p2: ["mg-repellent-kit", "mg-iot-hub"] },
  "factories": { p1: ["mg-industrial-complete"], p2: ["mg-pro-1500", "mg-nozzle-c150"] },
  "warehouses": { p1: ["mg-industrial-complete"], p2: ["mg-pro-1500", "mg-iot-hub"] },
  "sports-venues": { p1: ["mg-mist-pro-x200"], p2: ["mg-iot-hub", "mg-pro-1500"] },
  "shopping-retail": { p1: ["mg-mist-pro-x200"], p2: ["mg-iot-hub", "mg-nozzle-c150"] },
  "greenhouse-agriculture": { p1: ["mg-mist-pro-x200"], p2: ["mg-nozzle-c150", "mg-iot-hub"] },
  "municipal-public": { p1: ["mg-industrial-complete"], p2: ["mg-repellent-kit", "mg-iot-hub"] },
  "events-entertainment": { p1: ["mg-mist-pro-x200"], p2: ["mg-repellent-kit", "mg-pro-1500"] },
  "pest-control": { p1: ["mg-repellent-kit"], p2: ["mg-mist-pro-x200", "mg-iot-hub"] },
};

const faqItems_ = (t: any) => [
  { question: t("howMuchCan100cooling"), answer: t("our150BarHigh") },
  { question: t("isTheSystemSuitable"), answer: t("yesAll100coolingComponents") },
  { question: t("howLongDoesInstallation"), answer: t("typicalInstallationTakes2") },
];

export default function IndustryDetailClient({
  industry,
  allIndustries,
}: {
  industry: Industry;
  allIndustries: Industry[];
}) {
  const tx = useTranslations("jx.industryDetail");
  const ty = useTranslations("resid.industryDetail");
  const faqItems = faqItems_(ty);
  const t = useTranslations();
  const related = allIndustries.filter((i) => i.slug !== industry.slug).slice(0, 3);
  const linkPicks = INDUSTRY_LINK_PICKS[industry.slug] ?? { p1: ["mg-mist-pro-x200"], p2: ["mg-pro-1500"] };

  return (
    <>
      <Navbar />
      <FAQSchema questions={faqItems} />

      <section className="relative pt-28 pb-20 bg-deep-950">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/industries" className="inline-flex items-center gap-2 text-gray-500 hover:text-spray-400 text-sm mb-6">
            <ArrowLeft size={16} />{t("industries.title")}
          </Link>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold text-white mb-4">
            {industry.name}
          </motion.h1>
          <p className="text-spray-400 text-lg mb-8">{industry.hero}<ProductTail picks={linkPicks.p1} /></p>

          <div className="space-y-10">
            <div className="glass-card-strong rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-white mb-3">{tx("theChallenge")}</h2>
              <p className="text-gray-400 leading-relaxed">{industry.challenge}<ProductTail picks={linkPicks.p2} lead="start" /></p>
            </div>

            <div className="glass-card-strong rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-spray-400 mb-3">{tx("the100coolingSolution")}</h2>
              <p className="text-gray-400 leading-relaxed">{industry.solution}</p>
            </div>

            <div className="glass-card-strong rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-white mb-4">Applications</h2>
              <ul className="space-y-2">
                {industry.applications.map((app, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-spray-400 shrink-0 mt-2" />{app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
              <p className="text-gray-400 italic text-lg mb-4">"{industry.caseStudy}"</p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-all">
                {t("nav.requestQuote")} <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-spray-500/10">
              <h2 className="text-xl font-bold text-white mb-6">{t("industries.relatedIndustries")}</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {related.map((ri) => (
                  <Link key={ri.slug} href={`/industries/${ri.slug}`} className="glass-card rounded-xl p-4 group hover:border-spray-500/30 transition-all">
                    <h3 className="text-white text-sm font-semibold mb-1 group-hover:text-spray-400 transition-colors">{ri.name}</h3>
                    <p className="text-gray-500 text-xs line-clamp-2">{ri.hero}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
