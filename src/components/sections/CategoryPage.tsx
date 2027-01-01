"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Package } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import RouteGuide from "@/components/sections/RouteGuide";
import ProductTail from "@/components/seo/ProductTail";
import type { Product } from "@/lib/products";

interface CategoryPageProps {
  title: string;
  subtitle: string;
  category: string;
  guideRoute?: string;
  products: Product[];
}

export default function CategoryPage({
  title,
  subtitle,
  category,
  guideRoute,
  products,
}: CategoryPageProps) {
  const tu = useTranslations("comp.categoryPage");
  const filtered = products.filter((p) => p.category === category);
  // Real product pages linked from paragraph 1 (subtitle) and paragraph 2
  // (added line below it). Picks stay inside the real 9-product catalogue.
  const CATEGORY_PICKS: Record<string, { p1: string[]; p2: string[] }> = {
    "pump-station": { p1: ["mg-pro-1500"], p2: ["mg-mist-pro-x200", "mg-nozzle-c150"] },
    "misting-system": { p1: ["mg-mist-pro-x200", "mg-industrial-complete"], p2: ["mg-pro-1500", "mg-iot-hub"] },
    "control": { p1: ["mg-iot-hub"], p2: ["mg-mist-pro-x200", "mg-pro-1500"] },
    "accessories": { p1: ["mg-nozzle-c150", "mg-repellent-kit"], p2: ["mg-mist-pro-x200", "mg-iot-hub"] },
    "datacenter-precooling": { p1: ["mg-dc-adiabatic-700", "mg-dc-coil-manifold-316", "mg-dc-ro-demin-400"], p2: ["mg-dc-adiabatic-700", "mg-dc-ro-demin-400"] },
  };
  const picks = CATEGORY_PICKS[category] ?? { p1: ["mg-mist-pro-x200"], p2: ["mg-pro-1500"] };
  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950" aria-labelledby="category-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText
              as="h1"
              id="category-heading"
              text={title}
              className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4"
              duration={0.5}
            />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}<ProductTail picks={picks.p1} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={picks.p2} lead="start" /></p>
          </div>
          <h2 className="sr-only">{tu("productsInThisCategory")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length > 0 ? (
              filtered.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={`/products/${p.slug}`}
                    className="glass-card-strong card-cq rounded-2xl overflow-hidden group flex flex-col h-full hover:border-spray-500/35 transition-all"
                  >
                    <div className="relative aspect-[4/3] bg-deep-900 overflow-hidden">
                      {p.mainImage ? (
                        <img
                          src={p.mainImage}
                          alt={`${p.name} — ${p.tagline}`}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package size={48} weight="duotone" className="text-spray-500/20" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p dir="ltr" className="text-spray-400 text-xs font-mono tracking-wider mb-2">
                        {p.slug.toUpperCase().replace(/-/g, " ")}
                      </p>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-spray-400 transition-colors line-clamp-2">
                        {p.name}
                      </h3>
                      <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1">{p.tagline}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-spray-500/10">
                        <span dir="ltr" className="text-white font-semibold text-sm">
                          {p.priceRange}
                        </span>
                        <span className="flex items-center gap-1 text-spray-400 text-sm font-medium group-hover:gap-2 transition-all">
                          {tu("details")}
                          <ArrowRight size={14} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-500 col-span-full text-center py-12">{tu("noProductsInThis")}</p>
            )}
          </div>
        </div>
      </section>
      {guideRoute && <RouteGuide route={guideRoute} />}
      {guideRoute === "datacenter-precooling" && (
        <section className="pb-20 bg-deep-950 section-auto-vis" aria-label="Related data center adiabatic cooling resources">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 text-sm">
            <Link href="/products/water-treatment" className="text-spray-400 hover:text-spray-300 transition-colors">
              RO water treatment &amp; conductivity control
            </Link>
            <Link href="/products/control-systems" className="text-spray-400 hover:text-spray-300 transition-colors">
              BACnet &amp; Modbus BMS controllers
            </Link>
            <Link href="/contact" className="text-spray-400 hover:text-spray-300 transition-colors">
              Request psychrometric chiller sizing (sales@100mist.com)
            </Link>
          </div>
        </section>
      )}
      {guideRoute === "complete-systems" && (
        <section className="pb-20 bg-deep-950 section-auto-vis" aria-label="Related complete misting system resources">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 text-sm">
            <Link href="/blog/how-misting-systems-work" className="text-spray-400 hover:text-spray-300 transition-colors">
              How high-pressure misting works
            </Link>
            <Link href="/applications/commercial-hospitality" className="text-spray-400 hover:text-spray-300 transition-colors">
              Commercial and hospitality cooling
            </Link>
            <Link href="/contact" className="text-spray-400 hover:text-spray-300 transition-colors">
              Request a system assessment
            </Link>
          </div>
        </section>
      )}
      {guideRoute === "water-treatment" && (
        <section className="pb-20 bg-deep-950 section-auto-vis" aria-label="Related water treatment resources">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 text-sm">
            <Link href="/products/datacenter-precooling" className="text-spray-400 hover:text-spray-300 transition-colors">
              Data center chiller adiabatic pre-cooling
            </Link>
            <Link href="/products/nozzles-accessories" className="text-spray-400 hover:text-spray-300 transition-colors">
              Misting nozzles and accessories
            </Link>
            <Link href="/contact" className="text-spray-400 hover:text-spray-300 transition-colors">
              Discuss water quality and filtration
            </Link>
          </div>
        </section>
      )}
      <Footer />
    </>
  );
}
