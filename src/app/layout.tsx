import type { Metadata } from "next";

/**
 * The real document shell lives in app/[locale]/layout.tsx so <html lang>
 * and dir are always emitted per-locale without duplicate document tags.
 */
export const metadata: Metadata = {
  verification: { google: "3Wq0IYvZ3vVY0jbxPtrrZ6s2pkzgheqm67PXhEOszl0" },
  title: "High-Pressure Misting & Adiabatic Cooling | 100mist.com",
  description:
    "Industrial 70–150 bar misting for data center chiller adiabatic pre-cooling, outdoor cooling, and dust suppression.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
