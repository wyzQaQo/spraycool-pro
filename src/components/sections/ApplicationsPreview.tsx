"use client";

import { useTranslations } from "next-intl";

import { motion } from "motion/react";
import {
  Buildings,
  House,
  Barn,
  Factory,
  Trophy,
  Cpu,
  ArrowRight,
} from "@phosphor-icons/react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import BlurText from "@/components/effects/BlurText";

const applicationCategories_ = (t: any) => [
  {
    title: t("commercialHospitality"),
    description: t("hotelsResortsRestaurantsBeach"),
    icon: <Buildings size={28} weight="duotone" />,
    href: "/applications/commercial-hospitality",
    items: [t("hotelCooling"), t("resortCooling"), t("restaurantPatio"), t("beachClub"), t("themePark")],
    color: "spray",
  },
  {
    title: t("residential"),
    description: t("backyardsPatiosGardensAnd"),
    icon: <House size={28} weight="duotone" />,
    href: "/applications/residential",
    items: [t("backyardMisting"), t("patioCooling"), t("gardenCooling")],
    color: "teal",
  },
  {
    title: t("agriculture"),
    description: t("greenhousesLivestockCoolingAnd"),
    icon: <Barn size={28} weight="duotone" />,
    href: "/applications/agriculture",
    items: [t("greenhouseMisting"), t("livestockCooling"), t("poultryFarmCooling")],
    color: "emerald",
  },
  {
    title: t("industrial"),
    description: t("dustSuppressionConstructionSites"),
    icon: <Factory size={28} weight="duotone" />,
    href: "/applications/industrial",
    items: [t("dustSuppression"), t("constructionSite"), t("warehouseCooling")],
    color: "amber",
  },
  {
    title: t("eventsSports"),
    description: t("stadiumsOutdoorEventsAnd"),
    icon: <Trophy size={28} weight="duotone" />,
    href: "/applications/events-sports",
    items: [t("stadiumCooling"), t("outdoorEvents"), t("golfCourseCooling")],
    color: "violet",
  },
];

const DC_CARD: Record<string, { title: string; description: string; items: string[] }> = {
  en: {
    title: "Data Center Chiller Pre-Cooling",
    description: "70–100 bar adiabatic fogging skids and RO water skids cutting chiller power 15–28% with 0 Pa winter airflow drop.",
    items: ["Air-Cooled Chillers", "Dry Coolers", "BACnet / Modbus", "RO < 15 µS/cm"],
  },
  ar: {
    title: "التبريد المسبق لمبردات مراكز البيانات",
    description: "وحدات رذاذ أديباتي 70–100 بار وتناضح عكسي RO لخفض استهلاك طاقة المبردات 15–28% دون فقد ضغط هوائي.",
    items: ["مبردات بالهواء", "المبردات الجافة", "BACnet / Modbus", "مياه RO"],
  },
  es: {
    title: "Pre-Enfriamiento Data Center",
    description: "Skids adiabáticos de 70–100 bar y ósmosis RO que reducen el consumo pico de chillers en 15–28 % con 0 Pa en invierno.",
    items: ["Chillers de Aire", "Dry Coolers", "BACnet / Modbus", "RO < 15 µS/cm"],
  },
  fr: {
    title: "Pré-Refroidissement Data Center",
    description: "Skids adiabatiques 70–100 bar et osmose RO réduisant la puissance des chillers de 15–28\u202f% sans perte de charge hivernale.",
    items: ["Chillers à Air", "Dry Coolers", "BACnet / Modbus", "RO < 15 µS/cm"],
  },
  pt: {
    title: "Pré-Resfriamento Data Center",
    description: "Skids adiabáticos 70–100 bar e osmose RO que reduzem o consumo de pico dos chillers em 15–28% com 0 Pa no inverno.",
    items: ["Chillers a Ar", "Dry Coolers", "BACnet / Modbus", "RO < 15 µS/cm"],
  },
};

export default function ApplicationsPreview() {
  const tu = useTranslations("comp.applicationsPreview");
  const locale = useLocale();
  const dc = DC_CARD[locale] ?? DC_CARD.en;
  const applicationCategories = [
    {
      title: dc.title,
      description: dc.description,
      icon: <Cpu size={28} weight="duotone" />,
      href: "/products/datacenter-precooling",
      items: dc.items,
      color: "spray",
    },
    ...applicationCategories_(tu),
  ];
  return (
    <section id="applications" className="relative py-28 md:py-36 overflow-hidden section-auto-vis">
      <div className="absolute inset-0 bg-deep-950" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <BlurText
            as="h2"
            text={tu("applications")}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white"
            duration={0.6}
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
          >{tu("fromLuxuryResortsTo")}</motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {applicationCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={cat.href}
                className="group block glass-card-strong card-cq rounded-2xl p-6 md:p-7 h-full border-spray-500/10 hover:border-spray-500/30 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-${cat.color}-500/10 border border-${cat.color}-500/20 flex items-center justify-center text-${cat.color}-400`}>
                    {cat.icon}
                  </div>
                  <ArrowRight
                    size={20}
                    weight="bold"
                    className="text-gray-600 group-hover:text-spray-400 group-hover:translate-x-1 transition-all duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-spray-300 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-full bg-spray-500/5 border border-spray-500/10 text-gray-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
