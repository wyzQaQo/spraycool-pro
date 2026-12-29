"use client";

import { useTranslations } from "next-intl";
import { FAQSchema } from "@/lib/schema";
import { CaretDown } from "@phosphor-icons/react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection({
  title,
  faqs,
  accentColor = "spray",
}: {
  title?: string;
  faqs: FAQItem[];
  accentColor?: "spray" | "emerald" | "amber" | "violet" | "rose" | "orange";
}) {
  const tu = useTranslations("comp.faqSection");

  const colorMap: Record<string, { border: string; icon: string }> = {
    spray: { border: "border-spray-500/20", icon: "text-spray-400" },
    emerald: { border: "border-emerald-500/20", icon: "text-emerald-400" },
    amber: { border: "border-amber-500/20", icon: "text-amber-400" },
    violet: { border: "border-violet-500/20", icon: "text-violet-400" },
    rose: { border: "border-rose-500/20", icon: "text-rose-400" },
    orange: { border: "border-orange-500/20", icon: "text-orange-400" },
  };

  const colors = colorMap[accentColor] || colorMap.spray;

  return (
    <section className="mb-16 section-auto-vis">
      <FAQSchema questions={faqs} />
      <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-8">
        {title || tu("frequentlyAskedQuestions")}
      </h2>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <details
            key={i}
            open={i === 0}
            className={`mwg-details group glass-card rounded-xl border ${colors.border} overflow-hidden transition-colors`}
          >
            <summary className="w-full flex items-center justify-between p-5 text-start hover:bg-white/[0.02] transition-colors cursor-pointer select-none">
              <h3 className="text-white font-semibold pe-4">{faq.question}</h3>
              <CaretDown
                size={20}
                weight="bold"
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 ${colors.icon} group-open:rotate-180`}
              />
            </summary>
            <div className="px-5 pb-5">
              <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
