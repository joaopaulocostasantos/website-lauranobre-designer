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
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {cta.title}
        </motion.h2>
        <motion.p
          className="mt-4 text-primary-foreground/80 text-lg max-w-lg mx-auto"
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
            className="gap-2"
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
