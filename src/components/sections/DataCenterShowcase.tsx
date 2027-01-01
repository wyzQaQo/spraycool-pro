"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Cpu, Drop, Gauge, ShieldCheck } from "@phosphor-icons/react";
import type { Product } from "@/lib/products";
import ProductTail from "@/components/seo/ProductTail";

const SECTION_COPY: Record<
  string,
  {
    badge: string;
    heading: string;
    sub: string;
    exploreAll: string;
    viewSpecs: string;
    kpis: { val: string; label: string }[];
  }
> = {
  en: {
    badge: "MISSION-CRITICAL COOLING",
    heading: "Data Center Chiller Adiabatic Pre-Cooling",
    sub: "Retrofit existing air-cooled chillers and dry coolers with 70–100 bar flash-evaporating fogging skids. Cut peak compressor draw by 15–28% with zero winter airflow penalty and < 15 µS/cm RO water protection.",
    exploreAll: "Explore Pre-Cooling Systems",
    viewSpecs: "View Engineering Specs",
    kpis: [
      { val: "15–28%", label: "Peak Chiller kW Reduction" },
      { val: "8–14°C", label: "Intake Air Dry-Bulb Drop" },
      { val: "0 Pa", label: "Dry-Mode Static Pressure Drop" },
      { val: "< 15 µS/cm", label: "Scale-Free RO Water Feed" },
    ],
  },
  ar: {
    badge: "تبريد المرافق الحرجة",
    heading: "التبريد التبخيري المسبق لمبردات مراكز البيانات",
    sub: "حدّث المبردات المبردة بالهواء والمبردات الجافة بوحدات رذاذ أديباتي بضغط 70–100 بار. خفّض استهلاك الضواغط بنسبة 15–28% دون أي مقاومة هواء شتاءً وبحماية مياه RO أقل من 15 µS/cm.",
    exploreAll: "استكشف أنظمة التبريد المسبق",
    viewSpecs: "عرض المواصفات الهندسية",
    kpis: [
      { val: "15–28%", label: "خفض استهلاك ذروة المبردات" },
      { val: "8–14°C", label: "خفض حرارة هواء الدخول" },
      { val: "0 Pa", label: "فقد ضغط هوائي شتاءً" },
      { val: "< 15 µS/cm", label: "مياه RO خالية من التكلس" },
    ],
  },
  es: {
    badge: "REFRIGERACIÓN CRÍTICA",
    heading: "Pre-Enfriamiento Adiabático para Chillers de Data Center",
    sub: "Modernice chillers enfriados por aire y dry coolers con skids de nebulización de 70–100 bar. Reduzca el consumo pico de compresores en 15–28 % sin pérdida de carga en invierno y con agua RO < 15 µS/cm.",
    exploreAll: "Ver Sistemas de Pre-Enfriamiento",
    viewSpecs: "Ver Ficha Técnica",
    kpis: [
      { val: "15–28%", label: "Ahorro Eléctrico en Chillers" },
      { val: "8–14°C", label: "Descenso Aire de Entrada" },
      { val: "0 Pa", label: "Pérdida de Carga en Invierno" },
      { val: "< 15 µS/cm", label: "Agua RO Libre de Cal" },
    ],
  },
  fr: {
    badge: "REFROIDISSEMENT CRITIQUE",
    heading: "Pré-Refroidissement Adiabatique de Chillers Data Center",
    sub: "Équipez vos chillers à air et dry coolers de skids haute pression 70–100 bar. Réduisez la puissance des compresseurs de 15–28\u202f% sans perte de charge hivernale et avec une eau osmosée < 15 µS/cm.",
    exploreAll: "Découvrir la Gamme Data Center",
    viewSpecs: "Voir les Spécifications",
    kpis: [
      { val: "15–28\u202f%", label: "Réduction Puissance Chiller" },
      { val: "8–14 °C", label: "Abaissement Air Entrant" },
      { val: "0 Pa", label: "Perte de Charge à Sec" },
      { val: "< 15 µS/cm", label: "Eau RO Sans Entartrage" },
    ],
  },
  pt: {
    badge: "RESFRIAMENTO CRÍTICO",
    heading: "Pré-Resfriamento Adiabático para Chillers de Data Center",
    sub: "Faça retrofit em chillers a ar e dry coolers com skids de nebulização 70–100 bar. Reduza a potência de pico dos compressores em 15–28% sem perda de carga no inverno e com água RO < 15 µS/cm.",
    exploreAll: "Ver Sistemas Data Center",
    viewSpecs: "Ver Especificações",
    kpis: [
      { val: "15–28%", label: "Redução de Pico nos Chillers" },
      { val: "8–14 °C", label: "Queda no Ar de Entrada" },
      { val: "0 Pa", label: "Perda de Carga no Inverno" },
      { val: "< 15 µS/cm", label: "Água RO Livre de Incrustação" },
    ],
  },
};

const KPI_ICONS = [Gauge, Drop, ShieldCheck, Cpu];

export default function DataCenterShowcase({ products }: { products: Product[] }) {
  const locale = useLocale();
  const copy = SECTION_COPY[locale] ?? SECTION_COPY.en;
  const dcProducts = products.filter((p) => p.category === "datacenter-precooling");

  if (dcProducts.length === 0) return null;

  return (
    <section
      id="datacenter-precooling"
      className="relative py-24 md:py-32 bg-deep-950 border-t border-spray-500/10 section-auto-vis"
      aria-labelledby="dc-precooling-heading"
    >
      <div className="absolute inset-0 bg-mesh opacity-60 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-spray-500/30 bg-spray-500/10 text-spray-300 text-xs font-semibold tracking-wider mb-4">
              <Cpu size={14} weight="fill" aria-hidden="true" />
              {copy.badge}
            </span>
            <h2
              id="dc-precooling-heading"
              className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
            >
              {copy.heading}
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              {copy.sub}
              <ProductTail picks={["mg-dc-adiabatic-700", "mg-dc-coil-manifold-316", "mg-dc-ro-demin-400"]} />
            </p>
          </div>

          <Link
            href="/products/datacenter-precooling"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-spray-500 text-black font-semibold text-sm hover:bg-spray-400 transition-colors shrink-0 self-start lg:self-end"
          >
            <span>{copy.exploreAll}</span>
            <ArrowRight size={16} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        {/* Engineering KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {copy.kpis.map((kpi, idx) => {
            const Icon = KPI_ICONS[idx % KPI_ICONS.length];
            return (
              <div key={kpi.label} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-spray-500/10 border border-spray-500/20 flex items-center justify-center text-spray-400 shrink-0">
                  <Icon size={22} weight="duotone" aria-hidden="true" />
                </div>
                <div>
                  <div dir="ltr" className="text-xl md:text-2xl font-bold text-white font-mono">
                    {kpi.val}
                  </div>
                  <div className="text-xs text-gray-400">{kpi.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 Engineering SKUs */}
        <div className="grid md:grid-cols-3 gap-6">
          {dcProducts.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="glass-card-strong card-cq rounded-2xl overflow-hidden group flex flex-col h-full hover:border-spray-500/40 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] bg-deep-900 overflow-hidden">
                <img
                  src={product.mainImage}
                  alt={`${product.name} — ${product.tagline}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-950/70 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 start-3 px-2.5 py-1 rounded-full bg-deep-950/85 border border-spray-500/30 text-spray-300 text-[11px] font-mono">
                  {product.slug.toUpperCase()}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-spray-400 transition-colors line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-5 flex-1">
                  {product.tagline}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-spray-500/10">
                  <span dir="ltr" className="text-white font-semibold text-sm">
                    {product.priceRange}
                  </span>
                  <span className="inline-flex items-center gap-1 text-spray-400 text-sm font-medium group-hover:gap-2 transition-all">
                    {copy.viewSpecs}
                    <ArrowRight size={14} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
