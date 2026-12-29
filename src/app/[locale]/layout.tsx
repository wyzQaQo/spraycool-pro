import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, defaultLocale, localeDirections, type Locale } from "@/i18n/config";
import { OrganizationSchema } from "@/lib/schema";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "./globals.css";
import GoogleAnalytics from "../components/GoogleAnalytics";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = hasLocale(locales, locale) ? locale : defaultLocale;

  // All titles <= 60 chars and descriptions <= 155 chars per markets.json
  const titles: Record<string, string> = {
    en: "High-Pressure Misting & Adiabatic Cooling | 100mist.com",
    ar: "أنظمة الرذاذ عالي الضغط والتبريد التبخيري | 100mist.com",
    es: "Nebulización Alta Presión y Pre-Enfriamiento | 100mist.com",
    fr: "Brumisation Haute Pression & Pré-Refroidissement | 100mist",
    pt: "Nebulização Alta Pressão e Resfriamento | 100mist.com",
  };

  const descriptions: Record<string, string> = {
    en: "Industrial 70–150 bar misting for data center chiller adiabatic pre-cooling, outdoor cooling, and dust suppression. 8–15°C dry cooling.",
    ar: "أنظمة رذاذ صناعي بضغط 70–150 بار للتبريد التبخيري لمبردات مراكز البيانات والتبريد الخارجي وكبح الغبار بخفض 8–15 درجة مئوية دون بلل.",
    es: "Sistemas industriales de nebulización de 70–150 bar para preenfriamiento adiabático de chillers, patios y supresión de polvo sin mojar.",
    fr: "Systèmes de brumisation 70–150 bar pour pré-refroidissement adiabatique de chillers data center, terrasses et abattage des poussières.",
    pt: "Sistemas industriais de nebulização 70–150 bar para pré-resfriamento adiabático de chillers, pátios e controle de poeira sem molhar.",
  };

  return {
    title: titles[validLocale] || titles.en,
    description: descriptions[validLocale] || descriptions.en,
    metadataBase: new URL("https://100mist.com"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();

  setRequestLocale(locale);

  const messages = (await import(`../../../messages/${locale}/common.json`)).default;
  const dir = localeDirections[locale as Locale];

  return (
    <html lang={locale} dir={dir} className="h-full antialiased">
      <head>
        <OrganizationSchema />
      </head>
      <body className="min-h-full bg-deep-950 text-gray-200 overflow-x-hidden">
        <div className="scroll-progress-bar" aria-hidden="true" />
        <GoogleAnalytics />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <main className="relative w-full max-w-full overflow-x-hidden">
            {children}
          </main>
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
