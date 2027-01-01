import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Bug, ArrowRight, CheckCircle, Buildings, House } from "@phosphor-icons/react/dist/ssr";
import FAQSection from "@/components/sections/FAQSection";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions on this route.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/problems/mosquito-problems",
    title: t.probMosquitoTitle,
    description: t.probMosquitoDesc,
  });
}

export default async function MosquitoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tc = await getTranslations({ locale, namespace: "pages.problems.mosquito" });
  const tx = await getTranslations({ locale, namespace: "jx.mosquito" });
  const tf = await getTranslations({ locale, namespace: "libfaq.mosquito" });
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
            <span className="text-gray-400">{tx("mosquitoProblems")}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-400 text-xs font-medium tracking-wider mb-6">
            <Bug size={14} weight="fill" />{tx("pROBLEMMosquitoInfestation")}</div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">{h1("mosquito-problems")}</h1>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">{tx("summerEveningsArePeak")}<ProductTail picks={["mg-repellent-kit", "mg-mist-pro-x200"]} /></p>

          <figure className="mb-10">
            <div className="glass-card rounded-2xl overflow-hidden">
              <img
                src="/images/problems/mosquito-resort-pool.jpg"
                alt={tx("sceneImageAlt")}
                width={1280}
                height={853}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-gray-500 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <span>{tx("sceneImageCaption")}</span>
              <a
                href="https://commons.wikimedia.org/wiki/File:The_Terraces,_Vanuatu_-_main_pool_(16556037630).jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-spray-400 transition-colors sm:text-right shrink-0"
              >
                {tx("sceneImageCredit")}
              </a>
            </figcaption>
          </figure>

          <div className="glass-card rounded-2xl p-6 md:p-8 border-orange-500/10 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("theProblem")}</h2>
            <ul className="space-y-3">
              {[
                tc("guestsLeaveEarlyCutting"),
                tc("negativeReviewsSpecificallyMention"),
                tc("citronellaCandlesAndCoils"),
                tc("manualSprayingIsLabor"),
                tc("chemicalFoggersRequireEvacuation"),
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-400">
                  <span className="text-orange-400 mt-1 shrink-0">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card-strong rounded-2xl p-6 md:p-8 border-spray-500/20 mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("the100coolingSolution")}</h2>
            <p className="text-gray-400 leading-relaxed mb-6">{tx("ourPeristalticDosingPump")}<ProductTail picks={["mg-iot-hub", "mg-pro-1500"]} lead="start" /></p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                tc("6MeterProtectiveBarrier"),
                tc("fullyAutomatedScheduling"),
                tc("ePARegisteredBotanicalFormulas"),
                tc("foodSafeWhenUsed"),
                tc("dualModeCoolingMosquito"),
                tc("upTo10000"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-spray-400">
                  <CheckCircle size={16} weight="fill" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">{tx("whereThisSolutionWorks")}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <Link href="/applications/commercial-hospitality" className="glass-card rounded-2xl p-5 text-center hover:border-spray-500/30 transition-colors">
              <Buildings size={28} className="text-spray-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold text-sm">{tx("resortsHotels")}</h3>
            </Link>
            <Link href="/applications/residential" className="glass-card rounded-2xl p-5 text-center hover:border-spray-500/30 transition-colors">
              <House size={28} className="text-spray-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold text-sm">{tx("residentialVillas")}</h3>
            </Link>
          </div>

          {/* FAQ */}
          <FAQSection title={tc("mosquitoControlFaq")} faqs={faqs} accentColor="orange" />

          <div className="text-center glass-card-strong rounded-2xl p-10 border-spray-500/20">
            <h2 className="text-2xl font-bold text-white mb-4">{tx("protectYourGuestsFrom")}</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tx("requestMosquitoControlQuote")}<ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
