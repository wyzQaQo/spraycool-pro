"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import {
  ArrowLeft,
  CheckCircle,
  Package,
  Clock,
  ShieldCheck,
  ArrowRight,
  CaretRight,
  WhatsappLogo,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FAQSection from "@/components/sections/FAQSection";
import {
  GeoAnswerLead,
  GeoSpecTable,
  GeoUseCases,
  GeoComparison,
} from "@/components/geo/GeoBlocks";
import type { Product } from "@/lib/products";
import { useLocale, useTranslations } from "next-intl";
import ProductTail from "@/components/seo/ProductTail";

// Related real product pages linked from the first two paragraphs of each
// product detail page (never the page itself).
const PRODUCT_LINK_PICKS: Record<string, string[]> = {
  "mg-pro-1500": ["mg-mist-pro-x200", "mg-nozzle-c150"],
  "mg-mist-pro-x200": ["mg-pro-1500", "mg-nozzle-c150"],
  "mg-nozzle-c150": ["mg-mist-pro-x200", "mg-pro-1500"],
  "mg-iot-hub": ["mg-mist-pro-x200", "mg-pro-1500"],
  "mg-repellent-kit": ["mg-mist-pro-x200", "mg-iot-hub"],
  "mg-industrial-complete": ["mg-pro-1500", "mg-nozzle-c150"],
  "mg-dc-adiabatic-700": ["mg-dc-coil-manifold-316", "mg-dc-ro-demin-400"],
  "mg-dc-coil-manifold-316": ["mg-dc-adiabatic-700", "mg-dc-ro-demin-400"],
  "mg-dc-ro-demin-400": ["mg-dc-adiabatic-700", "mg-dc-coil-manifold-316"],
};

const blogPosts = [
  { slug: "how-high-pressure-misting-works", title: "How High-Pressure Misting Works", category: "technical" },
  { slug: "how-to-choose-misting-system", title: "How to Choose a Misting System", category: "buyers-guide" },
  { slug: "misting-system-cost-breakdown", title: "Misting System Cost Breakdown", category: "buyers-guide" },
];

const DETAIL_COPY: Record<
  string,
  {
    requestQuote: string;
    whatsappDesk: string;
    useCasesHeading: string;
    comparisonHeading: string;
    resourcesSub: string;
    faqHeading: string;
  }
> = {
  en: {
    requestQuote: "Request Engineering Quote",
    whatsappDesk: "WhatsApp Sales",
    useCasesHeading: "Engineering Applications & Deployment Scenarios",
    comparisonHeading: "Technical Comparison",
    resourcesSub: "Learn more about high-pressure atomization, psychrometric sizing, and ROI",
    faqHeading: "Engineering & Procurement FAQ",
  },
  ar: {
    requestQuote: "اطلب عرض سعر هندسي",
    whatsappDesk: "واتساب المبيعات",
    useCasesHeading: "التطبيقات الهندسية وسيناريوهات التشغيل",
    comparisonHeading: "مقارنة تقنية",
    resourcesSub: "تعرّف على تقنية التبريد التبخيري عالي الضغط وحسابات السعة والعائد",
    faqHeading: "الأسئلة الهندسية والمشتريات الشائعة",
  },
  es: {
    requestQuote: "Solicitar Cotización Técnica",
    whatsappDesk: "WhatsApp Ventas",
    useCasesHeading: "Aplicaciones de Ingeniería y Escenarios de Despliegue",
    comparisonHeading: "Comparativa Técnica",
    resourcesSub: "Conozca más sobre atomización de alta presión, dimensionamiento y ROI",
    faqHeading: "Preguntas Frecuentes Técnicas",
  },
  fr: {
    requestQuote: "Demander un Devis Technique",
    whatsappDesk: "WhatsApp Ventes",
    useCasesHeading: "Applications d’Ingénierie et Scénarios de Déploiement",
    comparisonHeading: "Comparatif Technique",
    resourcesSub: "Approfondissez la brumisation haute pression, le dimensionnement et le ROI",
    faqHeading: "FAQ Technique et Approvisionnement",
  },
  pt: {
    requestQuote: "Solicitar Orçamento Técnico",
    whatsappDesk: "WhatsApp Vendas",
    useCasesHeading: "Aplicações de Engenharia e Cenários de Implantação",
    comparisonHeading: "Comparativo Técnico",
    resourcesSub: "Saiba mais sobre atomização de alta pressão, dimensionamento e ROI",
    faqHeading: "Perguntas Frequentes de Engenharia",
  },
};

export default function ProductDetailClient({
  product,
  allProducts,
}: {
  product: Product;
  allProducts: Product[];
}) {
  const t = useTranslations();
  const locale = useLocale();
  const copy = DETAIL_COPY[locale] ?? DETAIL_COPY.en;

  const gallery = product.images?.length
    ? product.images
    : product.mainImage
    ? [product.mainImage]
    : [];
  const [activeImg, setActiveImg] = useState(gallery[0] ?? product.mainImage ?? "");

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const isDataCenter = product.category === "datacenter-precooling";

  const faqItems = isDataCenter
    ? [
        {
          question: `Will ${product.name} cause water carryover or corrosion on chiller condenser coils?`,
          answer:
            "No. High-pressure 70–100 bar fogging produces 5–10 micron droplets that flash-evaporate within 400–600 mm upwind of condenser fins. Paired with < 15 µS/cm RO demineralized feedwater and 22 bar anti-drip check valves, fins stay dry and free of calcium scale.",
        },
        {
          question: "How much peak power and PUE reduction can data centers achieve?",
          answer:
            "Dropping intake dry-bulb temperature by 8–14°C lowers condenser saturation pressure and reduces air-cooled chiller compressor draw by 15–28% during hot afternoon peaks, while avoiding high-head-pressure derating trips above 42°C.",
        },
        {
          question: "Does the system integrate with existing DCIM / BMS platforms?",
          answer:
            "Yes. Native BACnet IP, Modbus TCP/RTU, SNMP, and dry-contact fault relays come standard so facility teams can monitor staging, conductivity, pressure, and UV lamp status inside existing DCIM dashboards.",
        },
        {
          question: "What is the static airflow penalty during winter dry mode?",
          answer:
            "Less than 1 Pa. Unlike cellulose evaporative pads that permanently restrict airflow by 35–80 Pa year-round, open 316L nozzle manifolds leave condenser faces unobstructed when inactive.",
        },
      ]
    : [
        {
          question: `How does the ${product.name} high-pressure misting system work?`,
          answer: `The ${product.name} pressurizes filtered water through precision ceramic or ruby nozzles to create 5–15 micron droplets. These micro-droplets flash-evaporate in mid-air, absorbing 2,257 kJ of heat per liter to achieve 8–15°C cooling without wetting surfaces.`,
        },
        {
          question: "What maintenance is required for reliable 24/7 operation?",
          answer:
            "Routine maintenance consists of periodic filter cartridge replacement, nozzle inspection every 6 months, and triplex pump oil changes every 2,000 operating hours. Automated pressure and low-water sensors protect the pump station continuously.",
        },
        {
          question: "What warranty and global engineering support are included?",
          answer: `The ${product.name} includes ${product.warranty} warranty coverage, serialized hydrostatic test documentation, and direct engineering support via sales@100mist.com and WhatsApp +1 (786) 408-2951.`,
        },
      ];

  const waHref = `https://wa.me/17864082951?text=${encodeURIComponent(
    `Hello 100mist.com engineering team, I would like specs and pricing for ${product.name} (${product.slug}).`
  )}`;

  return (
    <>
      <Navbar />

      <section className="relative pt-28 pb-12 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-spray-400 text-sm transition-colors mb-6"
          >
            <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
            {t("products.backToProducts")}
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card-strong rounded-2xl overflow-hidden aspect-[4/3] bg-deep-900"
              >
                {activeImg ? (
                  <img
                    src={activeImg}
                    alt={`${product.name} — ${product.tagline}`}
                    title={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package size={80} weight="duotone" className="text-spray-500/20" aria-hidden="true" />
                  </div>
                )}
              </motion.div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-4">
                  {gallery.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImg(image)}
                      aria-label={`${product.name} view ${index + 1}`}
                      className={`rounded-xl overflow-hidden aspect-[4/3] bg-deep-900 border transition-all cursor-pointer ${
                        activeImg === image
                          ? "border-spray-400 ring-2 ring-spray-400/40"
                          : "border-spray-500/15 hover:border-spray-500/40 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} engineering photo ${index + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <span dir="ltr" className="text-spray-400 text-xs font-mono tracking-wider mb-2 block">
                {product.slug.toUpperCase().replace(/-/g, " ")}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                {product.name}
              </h1>
              <p className="text-spray-400 text-lg mb-5">{product.tagline}<ProductTail picks={PRODUCT_LINK_PICKS[product.slug] ?? []} /></p>

              {product.answer_lead ? (
                <div className="mb-6">
                  <GeoAnswerLead>{product.answer_lead}<ProductTail picks={PRODUCT_LINK_PICKS[product.slug] ?? []} lead="start" /></GeoAnswerLead>
                </div>
              ) : null}

              <p className="text-gray-400 leading-relaxed mb-8">{product.description}<ProductTail picks={PRODUCT_LINK_PICKS[product.slug] ?? []} lead="specify" /></p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="glass-card rounded-xl p-4 text-center">
                  <span dir="ltr" className="text-spray-400 text-xl md:text-2xl font-bold block">
                    {product.priceRange.split(" - ")[0].split(" – ")[0]}
                  </span>
                  <span className="text-gray-400 text-xs">{t("products.startingFrom")}</span>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <Clock size={20} weight="fill" className="text-spray-400 mx-auto mb-1" aria-hidden="true" />
                  <span className="text-white text-sm font-medium block">{product.leadTime}</span>
                  <span className="text-gray-400 text-xs">{t("products.leadTime")}</span>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <ShieldCheck size={20} weight="fill" className="text-spray-400 mx-auto mb-1" aria-hidden="true" />
                  <span className="text-white text-sm font-medium block">{product.warranty}</span>
                  <span className="text-gray-400 text-xs">{t("products.warranty")}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="px-7 py-3.5 rounded-xl bg-spray-500 text-black font-semibold text-center hover:bg-spray-400 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  {copy.requestQuote}
                  <ArrowRight size={18} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366] font-medium text-center hover:bg-[#25D366]/20 transition-all inline-flex items-center justify-center gap-2"
                >
                  <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                  {copy.whatsappDesk}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-deep-950 border-t border-spray-500/10 section-auto-vis">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-white mb-8">{t("products.keyFeatures")}</h2>
              <div className="space-y-4">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={20} weight="fill" className="text-spray-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-8">{t("products.technicalSpecs")}</h2>
              <div className="glass-card rounded-xl px-5 py-2 overflow-x-auto">
                <GeoSpecTable caption={`${product.name} technical specifications`} rows={product.specs} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GEO Use Cases & Engineering Comparison */}
      {(product.use_cases?.length || product.comparison) && (
        <section className="py-16 bg-deep-900/50 border-t border-spray-500/10 section-auto-vis">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
            {product.use_cases && product.use_cases.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">{copy.useCasesHeading}</h2>
                <div className="glass-card rounded-2xl p-6">
                  <GeoUseCases items={product.use_cases} />
                </div>
              </div>
            )}

            {product.comparison && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">{copy.comparisonHeading}</h2>
                <div className="glass-card rounded-2xl p-6 overflow-x-auto">
                  <GeoComparison
                    caption={`${product.name} comparison`}
                    oursLabel={product.comparison.ours_label}
                    alternativeLabel={product.comparison.alternative_label}
                    rows={product.comparison.rows}
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-16 bg-deep-950 border-t border-spray-500/10 section-auto-vis">
        <div className="max-w-4xl mx-auto px-6">
          <FAQSection title={copy.faqHeading} faqs={faqItems} />
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="py-16 bg-deep-950 border-t border-spray-500/10 section-auto-vis">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-8">{t("products.relatedProducts")}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/products/${rp.slug}`}
                  className="glass-card card-cq rounded-xl overflow-hidden group hover:border-spray-500/30 transition-all block"
                >
                  {rp.mainImage && (
                    <div className="aspect-[16/10] bg-deep-900 overflow-hidden">
                      <img
                        src={rp.mainImage}
                        alt={rp.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <p dir="ltr" className="text-spray-400 text-xs font-mono tracking-wider mb-1">
                      {rp.slug.toUpperCase().replace(/-/g, " ")}
                    </p>
                    <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-spray-400 transition-colors line-clamp-2">
                      {rp.name}
                    </h3>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-3">{rp.tagline}</p>
                    <span className="text-spray-400 text-xs font-medium inline-flex items-center gap-1">
                      {t("products.viewDetails")}
                      <CaretRight size={12} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-deep-900 border-t border-spray-500/10 section-auto-vis">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white mb-2">{t("products.engineeringResources")}</h2>
          <p className="text-gray-400 text-sm mb-8">{copy.resourcesSub}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((rb) => (
              <Link
                key={rb.slug}
                href={`/blog/${rb.slug}`}
                className="glass-card card-cq rounded-xl p-5 group hover:border-spray-500/30 transition-all"
              >
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-spray-500/10 text-spray-400 border border-spray-500/20 mb-3 inline-block">
                  {rb.category}
                </span>
                <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-spray-400 transition-colors">
                  {rb.title}
                </h3>
                <span className="text-spray-400 text-xs font-medium inline-flex items-center gap-1">
                  {t("products.readArticle")}
                  <CaretRight size={12} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-deep-900 border-t border-spray-500/10 section-auto-vis">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t("products.customConfig")}</h2>
          <p className="text-gray-400 mb-8">{t("products.customConfigDesc")}</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-all duration-300"
          >
            {t("products.getConsultation")}
            <ArrowRight size={18} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
