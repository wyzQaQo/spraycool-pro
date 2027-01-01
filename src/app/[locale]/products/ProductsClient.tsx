"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Funnel, Package, Clock, ShieldCheck } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Product } from "@/lib/products";
import Aurora from "@/components/effects/Aurora";
import { useTranslations } from "next-intl";
import ProductTail from "@/components/seo/ProductTail";

function ProductCard({
  product,
  index,
  categoryLabel,
}: {
  product: Product;
  index: number;
  categoryLabel: string;
}) {
  const tp = useTranslations("jx.productsIndex");
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="glass-card-strong card-cq rounded-2xl overflow-hidden group flex flex-col h-full hover:border-spray-500/35 transition-all duration-300"
      >
        <div className="relative aspect-[4/3] bg-deep-900 overflow-hidden">
          {product.mainImage ? (
            <img
              src={product.mainImage}
              alt={`${product.name} — ${product.tagline}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package size={48} weight="duotone" className="text-spray-500/30" aria-hidden="true" />
            </div>
          )}
          <div className="absolute top-3 start-3">
            <span className="px-2.5 py-1 rounded-full bg-deep-950/85 backdrop-blur-sm border border-spray-500/25 text-spray-300 text-xs font-medium">
              {categoryLabel}
            </span>
          </div>
        </div>
        <div className="p-6 flex flex-col flex-1">
          <p dir="ltr" className="text-spray-400 text-xs font-mono tracking-wider mb-2">
            {product.slug.toUpperCase().replace(/-/g, " ")}
          </p>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-spray-400 transition-colors line-clamp-2">
            {product.name}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1">{product.tagline}</p>
          <div className="flex items-center justify-between pt-4 border-t border-spray-500/10">
            <span dir="ltr" className="text-white font-semibold text-sm">
              {product.priceRange}
            </span>
            <div className="flex items-center gap-1 text-spray-400 text-sm font-medium group-hover:gap-2 transition-all">
              {tp("details")} <ArrowRight size={14} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProductsClient({
  products,
  categories,
}: {
  products: Product[];
  categories: readonly { key: string; label: string }[];
}) {
  const tx = useTranslations("jx.productsIndex");
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <>
      <Navbar />
      <section className="relative pt-24 pb-4">
        <div className="absolute inset-0 top-16 bg-deep-950" />
        <div className="absolute inset-0 top-16 bg-mesh" />
        <Aurora colorStops={["#00d4ff", "#14b8a6", "#0ea5e9"]} speed={0.15} amplitude={0.3} />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-deep-950 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4"
          >
            {t("products.title")}
          </motion.h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{t("products.subtitle")}<ProductTail picks={["mg-pro-1500", "mg-mist-pro-x200"]} /></p>
            <p className="text-gray-400 text-base max-w-xl mx-auto mt-3"><ProductTail picks={["mg-iot-hub", "mg-nozzle-c150"]} lead="start" /></p>
        </div>
      </section>

      <section className="relative py-16 bg-deep-950" aria-labelledby="product-catalogue">
        <div className="max-w-7xl mx-auto px-6">
          <h2 id="product-catalogue" className="sr-only">
            {tx("productCatalogue")}
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-10 overflow-x-auto pb-2"
          >
            <Funnel size={18} weight="fill" className="text-spray-400 shrink-0" aria-hidden="true" />
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.key
                    ? "bg-spray-500 text-black"
                    : "border border-spray-500/20 text-gray-300 hover:text-spray-400 hover:border-spray-500/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, i) => (
              <ProductCard
                key={product.slug}
                product={product}
                index={i}
                categoryLabel={categories.find((c) => c.key === product.category)?.label ?? product.category}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <Package size={48} weight="duotone" className="text-gray-600 mx-auto mb-4" aria-hidden="true" />
              <p className="text-gray-500">{tx("noProductsInThis")}</p>
            </div>
          )}
        </div>
      </section>

      <section className="relative py-24 bg-deep-950 border-t border-spray-500/5 section-auto-vis">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="sr-only">{tx("purchaseSupport")}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <ShieldCheck size={28} weight="duotone" aria-hidden="true" />, title: tx("warrantyTitle"), desc: tx("warrantyDesc") },
              { icon: <Clock size={28} weight="duotone" aria-hidden="true" />, title: tx("deliveryTitle"), desc: tx("deliveryDesc") },
              { icon: <Package size={28} weight="duotone" aria-hidden="true" />, title: tx("pricingTitle"), desc: tx("pricingDesc") },
            ].map((item) => (
              <div key={item.title} className="glass-card card-cq rounded-2xl p-6 text-center">
                <div className="w-14 h-14 rounded-xl bg-spray-500/10 border border-spray-500/20 flex items-center justify-center mx-auto mb-4 text-spray-400">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
