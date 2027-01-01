"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Drop, WhatsappLogo, Envelope, Phone, MapPin } from "@phosphor-icons/react";

const DC_LINK_LABEL: Record<string, string> = {
  en: "Data Center Pre-Cooling",
  ar: "التبريد التبخيري لمراكز البيانات",
  es: "Pre-Enfriamiento Data Center",
  fr: "Pré-Refroidissement Data Center",
  pt: "Pré-Resfriamento Data Center",
};

export default function Footer() {
  const tu = useTranslations("comp.footer");
  const t = useTranslations();
  const locale = useLocale();
  const year = new Date().getFullYear();

  const footerLinks = {
    [t("footer.products")]: [
      { label: DC_LINK_LABEL[locale] ?? DC_LINK_LABEL.en, href: "/products/datacenter-precooling" as const },
      { label: tu("completeSystems"), href: "/products/complete-systems" as const },
      { label: tu("pumpStations"), href: "/products/pump-stations" as const },
      { label: tu("nozzlesAccessories"), href: "/products/nozzles-accessories" as const },
      { label: tu("controlSystems"), href: "/products/control-systems" as const },
      { label: tu("mosquitoSystems"), href: "/products/mosquito-systems" as const },
      { label: tu("waterTreatment"), href: "/products/water-treatment" as const },
    ],
    [tu("applications")]: [
      { label: tu("commercialHospitality"), href: "/applications/commercial-hospitality" as const },
      { label: tu("residential"), href: "/applications/residential" as const },
      { label: tu("agriculture"), href: "/applications/agriculture" as const },
      { label: tu("industrial"), href: "/applications/industrial" as const },
      { label: tu("eventsSports"), href: "/applications/events-sports" as const },
    ],
    [t("footer.company")]: [
      { label: tu("aboutUs"), href: "/about" as const },
      { label: tu("ourFactory"), href: "/factory" as const },
      { label: tu("qualityControl"), href: "/quality" as const },
      { label: tu("certifications"), href: "/certificates" as const },
      { label: "Blog", href: "/blog" as const },
    ],
    [t("footer.support")]: [
      { label: tu("contactUs"), href: "/contact" as const },
      { label: "FAQ", href: "/faq" as const },
      { label: tu("resourceCenter"), href: "/resources" as const },
      { label: tu("privacyPolicy"), href: "/privacy-policy" as const },
      { label: tu("termsOfService"), href: "/terms-of-service" as const },
    ],
  };

  return (
    <footer className="relative border-t border-spray-500/10 bg-deep-950 section-auto-vis">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand + Contact Info */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-spray-500 to-spray-600 flex items-center justify-center">
                <Drop size={20} weight="fill" className="text-white" aria-hidden="true" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                100<span className="text-spray-400">Cooling</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              {t("site.tagline")}
            </p>

            {/* Contact Details */}
            <div className="space-y-3 mb-5">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-spray-400 mt-0.5 shrink-0" weight="fill" aria-hidden="true" />
                <span className="text-gray-400 text-xs leading-relaxed">
                  Yangguo Trade LLC<br />
                  30 N Gould St Ste N<br />
                  Sheridan, WY 82801, USA
                </span>
              </div>
              <a href="tel:+17864082951" className="flex items-center gap-2.5 group">
                <Phone size={15} className="text-spray-400 shrink-0" weight="fill" aria-hidden="true" />
                <span dir="ltr" className="text-gray-400 text-xs group-hover:text-spray-400 transition-colors">
                  +1 (786) 408-2951
                </span>
              </a>
              <a
                href="https://wa.me/17864082951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 group"
              >
                <WhatsappLogo size={15} className="text-[#25D366] shrink-0" weight="fill" aria-hidden="true" />
                <span dir="ltr" className="text-gray-400 text-xs group-hover:text-[#25D366] transition-colors">
                  WhatsApp: +1 (786) 408-2951
                </span>
              </a>
              <a href="mailto:sales@100mist.com" className="flex items-center gap-2.5 group">
                <Envelope size={15} className="text-spray-400 shrink-0" weight="fill" aria-hidden="true" />
                <span dir="ltr" className="text-gray-400 text-xs group-hover:text-spray-400 transition-colors">
                  sales@100mist.com
                </span>
              </a>
            </div>

            {/* Direct Channels */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/17864082951"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp +1 (786) 408-2951"
                className="w-8 h-8 rounded-lg bg-[#25D366]/10 border border-[#25D366]/25 flex items-center justify-center text-[#25D366] hover:border-[#25D366]/60 transition-all"
              >
                <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
              </a>
              <a
                href="mailto:sales@100mist.com"
                aria-label="Email sales@100mist.com"
                className="w-8 h-8 rounded-lg bg-spray-500/10 border border-spray-500/20 flex items-center justify-center text-gray-300 hover:text-spray-400 hover:border-spray-500/40 transition-all"
              >
                <Envelope size={16} weight="fill" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-white font-semibold text-sm mb-4">{title}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-gray-400 text-sm hover:text-spray-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-spray-500/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {year} Yangguo Trade LLC — 100mist.com. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-gray-500 text-xs hover:text-spray-400 transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms-of-service" className="text-gray-500 text-xs hover:text-spray-400 transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
