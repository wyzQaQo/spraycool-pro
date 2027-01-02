"use client";

import { motion } from "motion/react";
import { FilePdf, FileText, Cube, BookOpen, DownloadSimple, ArrowRight } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";


const resources_ = (t: any) => [
  { title: t("mGPro1500Datasheet"), desc: t("completeTechnicalSpecificationsFor"), type: "PDF", icon: FilePdf, size: "2.4 MB", cat: t("productDatasheets") },
  { title: "Product Catalog 2026", desc: t("fullProductLineOverview"), type: "PDF", icon: BookOpen, size: "8.1 MB", cat: t("productDatasheets") },
  { title: t("installationCommissioningGuide"), desc: t("stepByStepInstallation"), type: "PDF", icon: FileText, size: "5.7 MB", cat: t("technicalDocumentation") },
  { title: t("maintenanceServiceManual"), desc: t("scheduledMaintenanceProceduresAnd"), type: "PDF", icon: FileText, size: "3.2 MB", cat: t("technicalDocumentation") },
  { title: t("mGIotHubApi"), desc: t("rESTApiReferenceFor"), type: "PDF", icon: FileText, size: "1.8 MB", cat: t("technicalDocumentation") },
  { title: t("nozzleConfigurationCalculator"), desc: t("spreadsheetToolForCalculating"), type: "XLSX", icon: FileText, size: "0.5 MB", cat: t("toolsCalculators") },
  { title: t("rOICalculatorTemplate"), desc: t("estimatePaybackPeriodFor"), type: "XLSX", icon: FileText, size: "0.3 MB", cat: t("toolsCalculators") },
  { title: t("mGPro1500Cad"), desc: t("3DStepFileFor"), type: "STEP", icon: Cube, size: "12.6 MB", cat: t("cADFiles") },
  { title: t("nozzleAssemblyCad"), desc: t("detailed3dModelOf"), type: "STEP", icon: Cube, size: "3.4 MB", cat: t("cADFiles") },
  { title: t("cEDeclarationOfConformity"), desc: t("officialCeMarkingDocumentation"), type: "PDF", icon: FilePdf, size: "1.1 MB", cat: t("certifications") },
  { title: t("isoCertificate"), desc: t("currentIsoCertificationFrom"), type: "PDF", icon: FilePdf, size: "0.9 MB", cat: t("certifications") },
  { title: t("materialSafetyDataSheets"), desc: t("mSDSForBotanicalRepellent"), type: "PDF", icon: FilePdf, size: "0.6 MB", cat: t("certifications") },
];

export default function ResourcesPage() {
  const tc = useTranslations("pages.resources");
  const resources = resources_(tc);
  // Derived inside the component: the list is built from the translator now,
  // so it no longer exists at module scope.
  const cats = [...new Set(resources.map(r => r.cat))];
  const t = useTranslations();
  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText as="h1" text={t("resources.title")} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4" duration={0.5} />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t("resources.subtitle")}<ProductTail picks={["mg-pro-1500", "mg-mist-pro-x200"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-iot-hub", "mg-nozzle-c150"]} lead="start" /></p>
          </div>

          {cats.map((cat, ci) => (
            <div key={cat} className="mb-12">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-spray-400" />{cat}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {resources.filter(r => r.cat === cat).map((r, i) => (
                  <motion.a key={i} href="#" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (ci * 3 + i) * 0.03 }} className="glass-card rounded-xl p-5 group hover:border-spray-500/30 transition-all flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-spray-500/10 flex items-center justify-center shrink-0">
                      <r.icon size={20} weight="duotone" className="text-spray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium text-sm mb-1 truncate">{r.title}</h3>
                      <p className="text-gray-500 text-xs mb-2">{r.desc}</p>
                      <div className="flex items-center gap-2 text-gray-600 text-xs">
                        <span className="px-2 py-0.5 rounded bg-deep-800">{r.type}</span>
                        <span>{r.size}</span>
                      </div>
                    </div>
                    <DownloadSimple size={18} className="text-gray-600 group-hover:text-spray-400 transition-colors shrink-0 mt-1" />
                  </motion.a>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-16 glass-card-strong rounded-2xl p-8 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">{t("resources.needSpecific")}</h2>
            <p className="text-gray-400 mb-6">{t("resources.needSpecificDesc")}</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-all">{t("resources.requestCustom")}<ArrowRight size={18} weight="bold" /></Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
