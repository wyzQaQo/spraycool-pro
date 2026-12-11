import { getRequestConfig } from "next-intl/server";
import { locales, defaultLocale, type Locale } from "./config";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale: Locale = locales.includes(requested as Locale)
    ? (requested as Locale)
    : defaultLocale;

  // Messages live in one file per locale directory: messages/<locale>/common.json.
  const messages = (await import(`../../messages/${locale}/common.json`)).default;

  return { locale, messages };
});
