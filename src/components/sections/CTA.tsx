"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowRight, PaperPlaneTilt, CheckCircle, Envelope, WhatsappLogo } from "@phosphor-icons/react";
import Waves from "@/components/effects/Waves";

export default function CTA() {
  const tu = useTranslations("comp.cta");
  const t = useTranslations();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-32 md:py-40 overflow-hidden section-auto-vis">
      <div className="absolute inset-0 bg-deep-950" />
      <Waves
        lineColor="rgba(0, 212, 255, 0.08)"
        waveSpeedX={0.015}
        waveSpeedY={0.01}
        waveAmp={100}
        friction={0.94}
        tension={0.003}
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-spray-500/3 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4"
          >
            {t("cta.title")}
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-6">
            {t("cta.subtitle")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <a
              href="mailto:sales@100mist.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-spray-500/20 text-spray-300 hover:border-spray-500/50 transition-colors"
            >
              <Envelope size={16} weight="fill" aria-hidden="true" />
              <span dir="ltr">sales@100mist.com</span>
            </a>
            <a
              href="https://wa.me/17864082951"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-[#25D366]/30 text-[#25D366] hover:border-[#25D366]/60 transition-colors"
            >
              <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
              <span dir="ltr">+1 (786) 408-2951</span>
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          {submitted ? (
            <div className="glass-card-strong rounded-2xl p-12 text-center">
              <CheckCircle size={56} weight="fill" className="text-spray-400 mx-auto mb-4" aria-hidden="true" />
              <h3 className="text-2xl font-bold text-white mb-2">{tu("inquiryReceived")}</h3>
              <p className="text-gray-400">{tu("ourEngineeringTeamWill")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card-strong rounded-2xl p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="cta-name" className="block text-sm font-medium text-gray-300 mb-2">{tu("fullName")}</label>
                  <input id="cta-name" name="name" type="text" autoComplete="name" required className="w-full px-4 py-3 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 focus:ring-1 focus:ring-spray-500/30 transition-all" placeholder={tu("johnSmith")} />
                </div>
                <div>
                  <label htmlFor="cta-company" className="block text-sm font-medium text-gray-300 mb-2">{tu("company")}</label>
                  <input id="cta-company" name="company" type="text" autoComplete="organization" required className="w-full px-4 py-3 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 focus:ring-1 focus:ring-spray-500/30 transition-all" placeholder={tu("yourCompanyLtd")} />
                </div>
                <div>
                  <label htmlFor="cta-email" className="block text-sm font-medium text-gray-300 mb-2">{tu("email")}</label>
                  <input id="cta-email" name="email" type="email" autoComplete="email" required className="w-full px-4 py-3 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 focus:ring-1 focus:ring-spray-500/30 transition-all" placeholder="sales@100mist.com" />
                </div>
                <div>
                  <label htmlFor="cta-phone" className="block text-sm font-medium text-gray-300 mb-2">{tu("phone")}</label>
                  <input id="cta-phone" name="phone" type="tel" autoComplete="tel" className="w-full px-4 py-3 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 focus:ring-1 focus:ring-spray-500/30 transition-all" placeholder="+1 (786) 408-2951" />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="cta-details" className="block text-sm font-medium text-gray-300 mb-2">{tu("projectDetails")}</label>
                <textarea id="cta-details" name="details" required rows={4} className="w-full px-4 py-3 rounded-xl bg-deep-900 border border-spray-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-spray-500/50 focus:ring-1 focus:ring-spray-500/30 transition-all" placeholder={tu("tellUsAboutYour")} />
              </div>
              <button type="submit" className="w-full group px-8 py-4 rounded-xl bg-spray-500 text-black font-semibold text-base hover:bg-spray-400 transition-all duration-300 hover:shadow-lg hover:shadow-spray-500/30 inline-flex items-center justify-center gap-2 cursor-pointer">
                <PaperPlaneTilt size={20} weight="fill" aria-hidden="true" />
                {t("cta.button")}
                <ArrowRight size={18} weight="bold" aria-hidden="true" className="group-hover:translate-x-1 rtl:rotate-180 transition-transform" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
