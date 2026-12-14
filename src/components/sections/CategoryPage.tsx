"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Package } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import RouteGuide from "@/components/sections/RouteGuide";
import type { Product } from "@/lib/products";

interface CategoryPageProps {
  title: string;
  subtitle: string;
  category: string;
  /** Key into RouteGuide; the hub routes were 89-115 words without it. */
  guideRoute?: string;
  /**
   * The locale's product list. It used to be imported straight from
   * `@/lib/products`, the English array, so every hub card on /ar, /es and /fr
   * rendered an English name and tagline under a translated heading.
   */
  products: Product[];
}

export default function CategoryPage({ title, subtitle, category, guideRoute, products }: CategoryPageProps) {
  const tu = useTranslations("comp.categoryPage");
  const filtered = products.filter(p => p.category === category);
  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950" aria-labelledby="category-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText as="h1" id="category-heading" text={title} className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4" duration={0.5} />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>
          </div>
          <h2 className="sr-only">{tu("productsInThisCategory")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length > 0 ? filtered.map((p, i) => (
              <motion.div key={p.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Link href={`/products/${p.slug}`} className="glass-card-strong rounded-2xl overflow-hidden group block h-full hover:border-spray-500/30 transition-all">
                  <div className="relative aspect-square bg-deep-900 overflow-hidden">
                    {p.mainImage ? (
                      <>
                        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at center, rgba(148,163,184,0.18), rgba(15,27,45,0) 70%)" }} />
                        <img src={p.mainImage} alt={p.name} className="relative w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-700" />
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Package size={48} weight="duotone" className="text-spray-500/20" /></div>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-spray-400 text-xs font-mono tracking-wider mb-2">{p.slug.toUpperCase().replace(/-/g, " ")}</p>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-spray-400 transition-colors line-clamp-2">{p.name}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{p.tagline}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-spray-500/10">
                      <span className="text-white font-semibold text-sm">{p.priceRange}</span>
                      <span className="flex items-center gap-1 text-spray-400 text-sm font-medium group-hover:gap-2 transition-all">{tu("details")}<ArrowRight size={14} weight="bold" /></span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )) : <p className="text-gray-500 col-span-full text-center py-12">{tu("noProductsInThis")}</p>}
          </div>
        </div>
      </section>
      {guideRoute && <RouteGuide route={guideRoute} />}
      {guideRoute === "complete-systems" && (
        <section className="pb-20 bg-deep-950" aria-label="Related complete misting system resources">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 text-sm">
            <Link href="/blog/how-misting-systems-work" className="text-spray-400 hover:text-spray-300 transition-colors">How high-pressure misting works</Link>
            <Link href="/applications/commercial-hospitality" className="text-spray-400 hover:text-spray-300 transition-colors">Commercial and hospitality cooling</Link>
            <Link href="/contact" className="text-spray-400 hover:text-spray-300 transition-colors">Request a system assessment</Link>
          </div>
        </section>
      )}
      {guideRoute === "water-treatment" && (
        <section className="pb-20 bg-deep-950" aria-label="Related water treatment resources">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 text-sm">
            <Link href="/products/nozzles-accessories" className="text-spray-400 hover:text-spray-300 transition-colors">Misting nozzles and accessories</Link>
            <Link href="/blog/how-misting-systems-work" className="text-spray-400 hover:text-spray-300 transition-colors">How misting system filtration works</Link>
            <Link href="/contact" className="text-spray-400 hover:text-spray-300 transition-colors">Discuss water quality and filtration</Link>
          </div>
        </section>
      )}
      <Footer />
    </>
  );
}
