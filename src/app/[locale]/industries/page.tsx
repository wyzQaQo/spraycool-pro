import { getIndustries } from "@/lib/data";
import IndustriesClient from "./IndustriesClient";

import { buildPageMetadata, seo } from "@/lib/page-metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/industries",
    title: t.industriesTitle,
    description: t.industriesDesc,
  });
}


export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const industries = await getIndustries(locale);
  return <IndustriesClient industries={industries} />;
}
