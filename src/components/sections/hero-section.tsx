"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";
import { trackCtaClick } from "@/lib/ga4";

interface HeroSectionProps {
  dict: Dictionary;
  locale: Locale;
}

const fadeUpProps = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export function HeroSection({ dict, locale }: HeroSectionProps) {
  const { hero, highlights } = dict;

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-primary/5"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl">
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight whitespace-pre-line text-foreground"
            {...fadeUpProps(0)}
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed"
            {...fadeUpProps(0.15)}
          >
            {hero.sub}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            {...fadeUpProps(0.3)}
          >
            <ButtonLink
              href={`/${locale}/contato`}
              size="lg"
              className="gap-2"
              onClick={() => trackCtaClick("hero-primary", `/${locale}/contato`)}
            >
              {hero.cta}
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink
              href={`/${locale}#portfolio`}
              variant="outline"
              size="lg"
              onClick={() => trackCtaClick("hero-secondary", `/${locale}#portfolio`)}
            >
              {hero.ctaSecondary}
            </ButtonLink>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-wrap gap-6 sm:gap-10"
            {...fadeUpProps(0.45)}
          >
            {highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <Sparkles
                  size={16}
                  className="text-primary shrink-0"
                  aria-hidden
                />
                <div>
                  <p className="text-xl font-bold text-primary">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
