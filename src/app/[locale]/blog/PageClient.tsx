"use client";

import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { ArrowRight, BookOpen, Clock } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import { useTranslations } from "next-intl";
import ProductTail from "@/components/seo/ProductTail";


const blogPosts_ = (t: any, tx: any) => [
  { slug: "how-high-pressure-misting-works", title: t("howHighPressureMisting"), excerpt: t("understandThePhysicsBehind"), category: "technical", date: "2026-05-15", readTime: "8 min", tags: ["technology",t("coolingScience")] },
  { slug: "high-pressure-vs-low-pressure-misting", title: t("highPressureVsLow"), excerpt: t("pressureMattersWeBreak"), category: "technical", date: "2026-05-10", readTime: "6 min", tags: ["technology","comparison"] },
  { slug: "outdoor-cooling-for-restaurants-guide", title: t("outdoorCoolingSolutionsFor"), excerpt: t("howLeadingRestaurantChains"), category: "application", date: "2026-04-28", readTime: "10 min", tags: ["restaurants","hospitality","ROI"] },
  { slug: "factory-floor-cooling-productivity", title: t("factoryFloorCoolingReducing"), excerpt: t("heatStressCostsFactories"), category: "application", date: "2026-04-20", readTime: "7 min", tags: ["industrial","productivity","ROI"] },
  { slug: "how-to-choose-misting-system", title: t("howToChooseThe"), excerpt: t("pressureCoverageAreaNozzle"), category: "buyers-guide", date: "2026-04-12", readTime: "9 min", tags: ["buyers guide","evaluation"] },
  { slug: "misting-system-cost-breakdown", title: t("mistingSystemCostBreakdown"), excerpt: t("whatShouldACommercial"), category: "buyers-guide", date: "2026-04-05", readTime: "7 min", tags: ["pricing","ROI",t("buyersGuide")] },
  // Standalone guide that was not listed on the index (0 inbound links before).
  { slug: "restaurant-outdoor-cooling-guide", title: tx("blog.postH1.restaurant-outdoor-cooling-guide"), excerpt: tx("pages.blog.restaurantGuide.howRestaurantsUseHigh"), category: "application", date: "2026-01-10", readTime: "10 min", tags: ["restaurants","hospitality","ROI"] },
];

const categories = ["all", "technical", "application", "buyers-guide"];

export default function BlogPage() {
  const tc = useTranslations("pages.blogIndex");
  const tx = useTranslations("jx.blogIndex");
  const t = useTranslations();
  const blogPosts = blogPosts_(tc, t);
  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText as="h1" text={t("blog.title")} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4" duration={0.5} />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t("blog.subtitle")}<ProductTail picks={["mg-mist-pro-x200", "mg-pro-1500"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-nozzle-c150", "mg-iot-hub"]} lead="start" /></p>
          </div>

          <h2 className="sr-only">{tx("allArticles")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Link href={`/blog/${post.slug}`} className="glass-card-strong rounded-2xl overflow-hidden group block h-full hover:border-spray-500/30 transition-all">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-spray-500/10 text-spray-400 border border-spray-500/20">{post.category}</span>
                      <span className="text-gray-600 text-xs flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-spray-400 transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-spray-500/10">
                      <span className="text-gray-600 text-xs">{post.date}</span>
                      <span className="flex items-center gap-1 text-spray-400 text-sm font-medium group-hover:gap-2 transition-all">Read<ArrowRight size={14} weight="bold" /></span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
