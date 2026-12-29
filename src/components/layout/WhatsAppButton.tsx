"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Envelope, WhatsappLogo, ArrowRight, X, Headset } from "@phosphor-icons/react";

const QUICK_COPY: Record<
  string,
  {
    trigger: string;
    heading: string;
    sub: string;
    waLabel: string;
    emailLabel: string;
    rfqLabel: string;
    response: string;
    waPrefill: string;
    closeLabel: string;
  }
> = {
  en: {
    trigger: "Quick Engineering Inquiry",
    heading: "Direct Engineering Desk",
    sub: "High-pressure misting & data center adiabatic pre-cooling quotes.",
    waLabel: "WhatsApp Sales",
    emailLabel: "Email Engineering",
    rfqLabel: "Open Full RFQ Form",
    response: "Typical engineering response within 12 business hours.",
    waPrefill: "Hello 100Cooling (100mist.com), I would like an engineering quote for a high-pressure misting / adiabatic pre-cooling system.",
    closeLabel: "Close quick inquiry panel",
  },
  ar: {
    trigger: "استفسار هندسي سريع",
    heading: "مكتب الهندسة والمبيعات المباشر",
    sub: "عروض أسعار لأنظمة الرذاذ عالي الضغط والتبريد التبخيري لمراكز البيانات.",
    waLabel: "واتساب المبيعات",
    emailLabel: "البريد الهندسي",
    rfqLabel: "نموذج طلب عرض السعر الكامل",
    response: "متوسط الرد الهندسي خلال 12 ساعة عمل.",
    waPrefill: "مرحباً فريق 100mist.com، أرغب في الحصول على عرض سعر هندسي لنظام رذاذ عالي الضغط أو تبريد مسبق لمبردات مراكز البيانات.",
    closeLabel: "إغلاق نافذة الاستفسار السريع",
  },
  es: {
    trigger: "Consulta Técnica Rápida",
    heading: "Mesa Directa de Ingeniería",
    sub: "Cotizaciones de nebulización de alta presión y preenfriamiento adiabático.",
    waLabel: "WhatsApp Ventas",
    emailLabel: "Correo Técnico",
    rfqLabel: "Abrir Formulario RFQ",
    response: "Respuesta de ingeniería habitual en menos de 12 horas hábiles.",
    waPrefill: "Hola equipo de 100mist.com, solicito una cotización técnica para un sistema de nebulización de alta presión o preenfriamiento adiabático.",
    closeLabel: "Cerrar panel de consulta rápida",
  },
  fr: {
    trigger: "Demande Technique Rapide",
    heading: "Bureau d’Ingénierie Direct",
    sub: "Devis brumisation haute pression et pré-refroidissement adiabatique.",
    waLabel: "WhatsApp Ventes",
    emailLabel: "E-mail Ingénierie",
    rfqLabel: "Ouvrir le formulaire RFQ",
    response: "Réponse technique habituelle sous 12 heures ouvrées.",
    waPrefill: "Bonjour l’équipe 100mist.com, je souhaite un devis technique pour un système de brumisation haute pression ou pré-refroidissement adiabatique.",
    closeLabel: "Fermer la fenêtre de demande rapide",
  },
  pt: {
    trigger: "Consulta Técnica Rápida",
    heading: "Atendimento Direto de Engenharia",
    sub: "Orçamentos de nebulização de alta pressão e pré-resfriamento adiabático.",
    waLabel: "WhatsApp Vendas",
    emailLabel: "E-mail de Engenharia",
    rfqLabel: "Abrir Formulário RFQ",
    response: "Resposta técnica média em até 12 horas úteis.",
    waPrefill: "Olá equipe 100mist.com, gostaria de um orçamento técnico para sistema de nebulização de alta pressão ou pré-resfriamento adiabático.",
    closeLabel: "Fechar painel de consulta rápida",
  },
};

export default function WhatsAppButton() {
  const tu = useTranslations("comp.whatsapp");
  const locale = useLocale();
  const copy = QUICK_COPY[locale] ?? QUICK_COPY.en;
  const waHref = `https://wa.me/17864082951?text=${encodeURIComponent(copy.waPrefill)}`;

  return (
    <>
      <button
        type="button"
        popoverTarget="quick-inquiry-popover"
        className="fixed bottom-6 [inset-inline-end:1.5rem] z-50 h-14 px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all duration-300 inline-flex items-center gap-2.5 font-semibold text-sm cursor-pointer"
        aria-label={tu("whatsApp") || copy.trigger}
      >
        <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
        <span className="hidden sm:inline">{copy.trigger}</span>
      </button>

      <div
        id="quick-inquiry-popover"
        popover="auto"
        className="quick-inquiry-popover"
        role="dialog"
        aria-label={copy.heading}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-spray-500/15 border border-spray-500/30 flex items-center justify-center text-spray-400 shrink-0">
              <Headset size={20} weight="duotone" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">{copy.heading}</p>
              <p className="text-xs text-gray-400 mt-0.5">{copy.sub}</p>
            </div>
          </div>
          <button
            type="button"
            popoverTarget="quick-inquiry-popover"
            popoverTargetAction="hide"
            aria-label={copy.closeLabel}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2.5 my-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 hover:bg-[#25D366]/25 transition-colors group"
          >
            <span className="flex items-center gap-2.5">
              <WhatsappLogo size={20} weight="fill" className="text-[#25D366] shrink-0" aria-hidden="true" />
              <span className="text-start">
                <span className="block text-xs font-semibold text-white">{copy.waLabel}</span>
                <span dir="ltr" className="block text-xs text-gray-300 font-mono">+1 (786) 408-2951</span>
              </span>
            </span>
            <ArrowRight size={15} weight="bold" className="text-[#25D366] rtl:rotate-180 shrink-0" aria-hidden="true" />
          </a>

          <a
            href="mailto:sales@100mist.com"
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-spray-500/10 border border-spray-500/25 hover:bg-spray-500/20 transition-colors group"
          >
            <span className="flex items-center gap-2.5">
              <Envelope size={20} weight="fill" className="text-spray-400 shrink-0" aria-hidden="true" />
              <span className="text-start">
                <span className="block text-xs font-semibold text-white">{copy.emailLabel}</span>
                <span dir="ltr" className="block text-xs text-gray-300 font-mono">sales@100mist.com</span>
              </span>
            </span>
            <ArrowRight size={15} weight="bold" className="text-spray-400 rtl:rotate-180 shrink-0" aria-hidden="true" />
          </a>

          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-spray-500 hover:bg-spray-400 text-black font-semibold text-xs transition-colors"
          >
            <span>{copy.rfqLabel}</span>
            <ArrowRight size={14} weight="bold" className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <p className="text-[11px] text-gray-400 leading-relaxed">{copy.response}</p>
      </div>
    </>
  );
}
