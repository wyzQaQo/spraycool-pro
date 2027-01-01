"use client";

import { useState } from "react";
import RouteGuide from "@/components/sections/RouteGuide";
import { motion } from "motion/react";
import { Phone, Envelope, MapPin, Clock, WhatsappLogo, PaperPlaneTilt, CheckCircle } from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlurText from "@/components/effects/BlurText";
import { useTranslations } from "next-intl";
import ProductTail from "@/components/seo/ProductTail";

export default function ContactPage() {
  const tz = useTranslations("resid2.contact");
  const ty = useTranslations("resid.contact");
  const t = useTranslations();
  const [submitted, setSubmitted] = useState(false);

  const channels = [
    {
      icon: Phone,
      label: t("contact.phone"),
      value: "+1 (786) 408-2951",
      href: "tel:+17864082951",
      sub: tz("monFri8am6pm"),
      ltr: true,
    },
    {
      icon: Envelope,
      label: t("contact.email"),
      value: "sales@100mist.com",
      href: "mailto:sales@100mist.com",
      sub: ty("responseWithin24Hours"),
      ltr: true,
    },
    {
      icon: WhatsappLogo,
      label: t("contact.whatsapp"),
      value: "+1 (786) 408-2951",
      href: "https://wa.me/17864082951",
      sub: ty("forUrgentInquiries"),
      ltr: true,
      external: true,
    },
    {
      icon: MapPin,
      label: t("contact.headquarters"),
      value: "30 N Gould St Ste N, Sheridan, WY 82801, USA",
      sub: "Global Shipping & Engineering Support",
      ltr: false,
    },
    {
      icon: Clock,
      label: t("contact.hours"),
      value: "Mon–Fri: 08:00 – 18:00 (EST / UTC-5)",
      sub: "",
      ltr: false,
    },
  ];

  return (
    <>
      <Navbar />
      <section className="relative pt-28 pb-20 bg-deep-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <BlurText
              as="h1"
              text={t("contact.title")}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4"
              duration={0.5}
            />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t("contact.subtitle")}<ProductTail picks={["mg-mist-pro-x200", "mg-pro-1500"]} /></p>
            <p className="text-gray-400 text-base max-w-2xl mx-auto mt-3"><ProductTail picks={["mg-industrial-complete", "mg-iot-hub"]} lead="start" /></p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="space-y-4">
              {channels.map((c, i) => {
                const content = (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card card-cq rounded-xl p-4 flex items-start gap-3 hover:border-spray-500/30 transition-colors"
                  >
                    <c.icon size={20} weight="duotone" className="text-spray-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">{c.label}</p>
                      <p dir={c.ltr ? "ltr" : undefined} className="text-white text-sm font-medium">
                        {c.value}
                      </p>
                      {c.sub && <p className="text-gray-500 text-xs mt-0.5">{c.sub}</p>}
                    </div>
                  </motion.div>
                );

                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={c.label}>{content}</div>
                );
              })}
            </div>

            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card-strong rounded-2xl p-10 text-center">
                  <CheckCircle size={56} weight="fill" className="text-spray-400 mx-auto mb-4" aria-hidden="true" />
                  <h2 className="text-2xl font-bold text-white mb-2">{t("contact.messageSent")}</h2>
                  <p className="text-gray-400 mb-4">{t("contact.messageSentDesc")}</p>
                  <p className="text-xs text-gray-400">
                    Direct desk:{" "}
                    <a href="mailto:sales@100mist.com" className="text-spray-400 underline">
                      sales@100mist.com
                    </a>{" "}
                    · WhatsApp{" "}
                    <a href="https://wa.me/17864082951" target="_blank" rel="noopener noreferrer" className="text-[#25D366] underline" dir="ltr">
                      +1 (786) 408-2951
                    </a>
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card-strong rounded-2xl p-6 md:p-8"
                >
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    {[
                      { label: t("contact.fullName"), type: "text", name: "fullName", autoComplete: "name", placeholder: "Alex Rivera", required: true },
                      { label: t("contact.company"), type: "text", name: "company", autoComplete: "organization", placeholder: "Facility / Engineering Co.", required: true },
                      { label: t("contact.emailField"), type: "email", name: "email", autoComplete: "email", placeholder: "sales@100mist.com", required: true },
                      { label: t("contact.phoneField"), type: "tel", name: "phone", autoComplete: "tel", placeholder: "+1 (786) 408-2951", required: false },
                    ].map((f) => (
                      <div key={f.name}>
                        <label htmlFor={`contact-${f.name}`} className="block text-sm font-medium text-gray-300 mb-1.5">
                          {f.label}
                        </label>
                        <input
                          id={`contact-${f.name}`}
                          name={f.name}
                          type={f.type}
                          autoComplete={f.autoComplete}
                          required={f.required}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-2.5 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 text-sm transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label htmlFor="contact-details" className="block text-sm font-medium text-gray-300 mb-1.5">
                      {t("contact.projectDetails")}
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      required
                      rows={4}
                      placeholder={ty("describeYourSpaceSize")}
                      className="w-full px-4 py-2.5 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 text-sm transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-8 py-3.5 rounded-xl bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PaperPlaneTilt size={20} weight="fill" aria-hidden="true" />
                    {t("contact.sendInquiry")}
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>
      <RouteGuide route="contact" />
      <Footer />
    </>
  );
}
