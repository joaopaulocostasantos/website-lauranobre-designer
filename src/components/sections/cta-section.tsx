"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";
import { trackCtaClick } from "@/lib/ga4";

interface CtaSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export function CtaSection({ dict, locale }: CtaSectionProps) {
  const { cta } = dict;

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.43 0.063 232) 0%, oklch(0.35 0.055 232) 50%, oklch(0.27 0.04 232) 100%)",
        }}
        aria-hidden
      />

      {/* Decorative rings */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-[60%] -translate-y-1/2 w-[280px] h-[280px] rounded-full border border-white/5 pointer-events-none"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {cta.title}
        </motion.h2>
        <motion.p
          className="mt-5 text-white/70 text-lg max-w-lg mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {cta.sub}
        </motion.p>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <ButtonLink
            href={`/${locale}/contato`}
            size="lg"
            variant="secondary"
            className="gap-2 !bg-white !text-primary hover:!bg-white/90 shadow-xl shadow-black/20 font-semibold"
            onClick={() => trackCtaClick("cta-section", `/${locale}/contato`)}
          >
            {cta.button}
            <ArrowRight size={16} />
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
