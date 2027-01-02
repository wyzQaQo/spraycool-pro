"use client";

import { motion } from "motion/react";
import RouteGuide from "@/components/sections/RouteGuide";
import { Factory, Users, Certificate, Globe, Gear, Warehouse } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";


export default function FactoryPage() {
  const tz = useTranslations("resid2.factory");
  const ty = useTranslations("resid.factory");
  const t = useTranslations();
  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText as="h1" text={t("factory.title")} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4" duration={0.5} />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t("factory.subtitle")}<ProductTail picks={["mg-industrial-complete", "mg-pro-1500"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-mist-pro-x200", "mg-nozzle-c150"]} lead="start" /></p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[{ icon: Warehouse, label: t("factory.floorArea"), value: "8,000 m\u00B2" },{ icon: Users, label: t("factory.workforce"), value: tz("120EngineersTechnicians") },{ icon: Gear, label: t("factory.productionLines"), value: tz("6Lines247") }].map((s,i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*0.1 }} className="glass-card-strong rounded-2xl p-8 text-center">
                <s.icon size={32} weight="duotone" className="text-spray-400 mx-auto mb-4" />
                <span className="text-3xl font-bold text-white block mb-1">{s.value}</span>
                <span className="text-gray-500 text-sm">{s.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">{t("factory.capabilities")}</h2>
              <div className="space-y-3">{[ty("cNCPrecisionMachiningCenter"),ty("stainlessSteelWeldingFabrication"),ty("ceramicComponentSinteringLaser"),ty("automatedAssemblyLinesWith"),ty("hydraulicPressureTestingLab"),tz("environmentalSimulationChamber20"),ty("pCBAssemblyForIot"),ty("powderCoatingAndSurface")].map((c,i)=>(<motion.div key={i} initial={{opacity:0,x:-10}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.05}} className="flex items-center gap-3 text-gray-300"><span className="w-2 h-2 rounded-full bg-spray-400 shrink-0" />{c}</motion.div>))}</div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">{t("factory.qualityControl")}</h2>
              <div className="space-y-3">{[ty("100PressureTestingOn"),ty("individualNozzleFlowRate"),ty("24HourContinuousRun"),ty("materialCompositionSpectrometryAnalysis"),ty("saltSprayCorrosionTesting"),ty("iP65IngressProtectionVerification"),ty("electricalSafetyTestingIec"),ty("finalQcAuditBefore")].map((q,i)=>(<motion.div key={i} initial={{opacity:0,x:10}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.05}} className="flex items-center gap-3 text-gray-300"><span className="w-2 h-2 rounded-full bg-teal-400 shrink-0" />{q}</motion.div>))}</div>
            </div>
          </div>

          <div className="mt-16 glass-card-strong rounded-2xl p-8 text-center">
            <Certificate size={40} weight="duotone" className="text-spray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">{t("factory.tourAvailable")}</h2>
            <p className="text-gray-400 mb-6">{t("factory.tourDesc")}</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-all">{t("factory.scheduleVisit")}</Link>
          </div>
        </div>
      </section>
      <RouteGuide route="factory" />
      <Footer />
    </>
  );
}
