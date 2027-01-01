"use client";

import { motion } from "motion/react";
import RouteGuide from "@/components/sections/RouteGuide";
import { Certificate, CheckCircle } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import { useTranslations } from "next-intl";
import ProductTail from "@/components/seo/ProductTail";


const certs_ = (t: any) => [
  { name: "ISO 9001:2015", body: "SGS", desc: t("iso9001Desc") },
  { name: t("cEMarking"), body: "T\u00DCV Rheinland", desc: t("europeanConformityForMachinery") },
  { name: t("roHSCompliant"), body: "SGS", desc: t("roHSDesc") },
  { name: t("uLListed"), body: t("uLSolutions"), desc: t("safetyCertificationForElectrical") },
  { name: "IP65 Rated", body: "T\u00DCV S\u00DCD", desc: t("ip65Desc") },
  { name: t("fDAFoodGrade"), body: "Intertek", desc: t("materialsInContactWith") },
  { name: "ISO 14001", body: "SGS", desc: t("iso14001Desc") },
  { name: "OHSAS 18001", body: "BSI", desc: t("ohsasDesc") },
];

export default function CertificatesPage() {
  const tc = useTranslations("pages.certificates");
  const tx = useTranslations("jx.certificates");
  const certs = certs_(tc);
  const t = useTranslations();
  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText as="h1" text={t("certificates.title")} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4" duration={0.5} />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t("certificates.subtitle")}<ProductTail picks={["mg-mist-pro-x200", "mg-industrial-complete"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-pro-1500", "mg-nozzle-c150"]} lead="start" /></p>
          </div>

          <h2 className="sr-only">{tx("certificationList")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certs.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass-card-strong rounded-2xl p-6 text-center group hover:border-spray-500/30 transition-all">
                <Certificate size={36} weight="duotone" className="text-spray-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-bold text-lg mb-1">{c.name}</h3>
                <p className="text-spray-400 text-xs font-mono tracking-wider mb-3">Issued by {c.body}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{c.desc}</p>
                <div className="mt-4 flex items-center justify-center gap-1 text-teal-400 text-xs">
                  <CheckCircle size={14} weight="fill" /> {t("certificates.valid")}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <RouteGuide route="certificates" />
      <Footer />
    </>
  );
}
