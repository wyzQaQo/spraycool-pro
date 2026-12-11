import type { Metadata } from "next";

/**
 * The real document shell lives in app/[locale]/layout.tsx: that is the only
 * place that knows the active locale, and <html lang> / dir must be per-locale.
 *
 * This layout used to render its own <html lang="en"> and [locale]/layout.tsx
 * rendered a second one, so every localized page shipped two <html> tags and
 * crawlers read the first — meaning /ar, /es and /fr all declared themselves
 * English. Returning children here keeps a single document element.
 */
export const metadata: Metadata = {
  verification: { google: "3Wq0IYvZ3vVY0jbxPtrrZ6s2pkzgheqm67PXhEOszl0" },
  title: "100Cooling | Outdoor Comfort Systems",
  description: "Outdoor comfort systems for resorts, hotels & commercial venues",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
