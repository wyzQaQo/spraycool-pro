"use client";

import { motion } from "motion/react";
import {
  Buildings,
  Globe,
  Users,
  Certificate,
  Factory,
  Leaf,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import CountUp from "@/components/effects/CountUp";
import Aurora from "@/components/effects/Aurora";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";


export default function AboutPage() {
  const tz = useTranslations("resid2.about");
  const tc = useTranslations("pages.about");
  const tx = useTranslations("jx.about");
  const t = useTranslations();
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 top-16 bg-deep-950" />
        <Aurora
          colorStops={["#00d4ff", "#14b8a6", "#0ea5e9"]}
          speed={0.2}
          amplitude={0.35}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-deep-950 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12">
          <div className="text-center max-w-3xl mx-auto">
            <BlurText
              as="h1"
              text={t("about.title")}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6"
              duration={0.6}
            />
            <p className="text-gray-400 text-lg leading-relaxed">
              {t("about.subtitle")}<ProductTail picks={["mg-mist-pro-x200", "mg-industrial-complete"]} />
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 500, suffix: "+", label: "Projects Completed" },
              { value: 60, suffix: "+", label: "Countries Served" },
              { value: 12, suffix: " yrs", label: "Industry Experience" },
              { value: 98, suffix: "%", label: "Client Retention" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-strong rounded-2xl p-8 text-center"
              >
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                  className="block text-3xl md:text-4xl font-bold text-white mb-2"
                />
                <span className="text-gray-500 text-sm">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-deep-950 border-t border-spray-500/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-spray-400 text-xs font-mono tracking-widest mb-3 block">{tx("oURStory")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{tx("fromEngineeringWorkshopTo")}</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>{tx("100CoolingStartedIn2012")}<ProductTail picks={["mg-iot-hub", "mg-nozzle-c150"]} lead="specify" /></p>
                <p>{tx("theSolutionWasnT")}</p>
                <p>{tz("todayOurSystemsCool")}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card-strong rounded-2xl p-8 space-y-6"
            >
              {[
                {
                  icon: <Factory size={24} weight="duotone" />,
                  title: tc("inHouseManufacturing"),
                  desc: tc("allPumpStationsControllers"),
                },
                {
                  icon: <Certificate size={24} weight="duotone" />,
                  title: tc("globalCertifications"),
                  desc: tc("cERohsUlIso"),
                },
                {
                  icon: <Globe size={24} weight="duotone" />,
                  title: tc("installationPartnersIn25"),
                  desc: tc("trainedAndCertifiedInstallation"),
                },
                {
                  icon: <Leaf size={24} weight="duotone" />,
                  title: tc("sustainabilityCommitment"),
                  desc: tc("ourSystemsUse90"),
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-spray-500/10 border border-spray-500/20 flex items-center justify-center shrink-0 text-spray-400">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-deep-900 border-t border-spray-500/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{tz("certificationsCompliance")}</h2>
          <p className="text-gray-400 mb-12 max-w-xl mx-auto">{tx("every100coolingProductIs")}</p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              "ISO 9001:2015",
              tc("cEMarking"),
              tc("roHSCompliant"),
              tc("uLListed"),
              tz("iP65Rated"),
              tc("fDAFoodGrade"),
            ].map((cert) => (
              <div
                key={cert}
                className="glass-card rounded-2xl px-8 py-5 border-spray-500/10 hover:border-spray-500/30 transition-all duration-300"
              >
                <Certificate
                  size={24}
                  weight="duotone"
                  className="text-spray-400 mx-auto mb-2"
                />
                <span className="text-white text-sm font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-deep-950 border-t border-spray-500/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{tx("letSBuildSomething")}</h2>
          <p className="text-gray-400 mb-8">{tx("whetherYouReOutfitting")}</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-all duration-300"
          >
            <Buildings size={20} weight="fill" />{tz("requestAQuote")}</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
