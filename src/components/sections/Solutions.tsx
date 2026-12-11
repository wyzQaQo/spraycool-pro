"use client";

import { useTranslations } from "next-intl";

import { motion } from "motion/react";
import {
  Storefront,
  Factory,
  Buildings,
  SoccerBall,
  ShoppingCart,
  Warehouse,
} from "@phosphor-icons/react";
import BlurText from "@/components/effects/BlurText";
import BounceCards from "@/components/effects/BounceCards";
import Particles from "@/components/effects/Particles";

const solutions_ = (t: any) => [
  {
    title: t("resortsHotels"),
    description:
      t("transformPoolsideAreasOutdoor"),
    icon: <Buildings size={28} weight="duotone" />,
  },
  {
    title: t("industrialFacilities"),
    description:
      t("coolFactoryFloorsWarehouses"),
    icon: <Factory size={28} weight="duotone" />,
  },
  {
    title: t("sportsVenues"),
    description:
      t("keepAthletesAndSpectators"),
    icon: <SoccerBall size={28} weight="duotone" />,
  },
  {
    title: t("commercialOutdoor"),
    description:
      t("restaurantPatiosShoppingPromenades"),
    icon: <Storefront size={28} weight="duotone" />,
  },
  {
    title: t("agriculturalGreenhouse"),
    description:
      t("regulateTemperatureAndHumidity"),
    icon: <Warehouse size={28} weight="duotone" />,
  },
  {
    title: t("municipalPublicSpaces"),
    description:
      t("coolPublicPlazasBus"),
    icon: <ShoppingCart size={28} weight="duotone" />,
  },
];

export default function Solutions() {
  const tu = useTranslations("comp.solutions");
  const solutions = solutions_(tu);
  return (
    <section id="solutions" className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-deep-950" />
      <Particles
        particleColor="rgba(0, 212, 255,"
        particleCount={60}
        speed={0.4}
        maxSize={3}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-deep-950/50 to-deep-950 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <BlurText
            text={tu("engineeredForEveryEnvironment")}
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

        <BounceCards
          cards={solutions}
          containerWidth={320}
          containerHeight={280}
          enableHover={true}
        />
      </div>
    </section>
  );
}
