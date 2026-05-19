"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
      {/* Dot grid pattern */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.43 0.063 232 / 0.07) 1.5px, transparent 1.5px)",
          backgroundSize: "30px 30px",
        }}
      />
      {/* Gradient overlay */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-primary/8"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 w-full text-center">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight whitespace-pre-line text-foreground"
          {...fadeUpProps(0)}
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed"
          {...fadeUpProps(0.15)}
        >
          {hero.sub}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-4 justify-center"
          {...fadeUpProps(0.3)}
        >
          <ButtonLink
            href={`/${locale}/contato`}
            size="lg"
            className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/35 transition-shadow"
            onClick={() => trackCtaClick("hero-primary", `/${locale}/contato`)}
          >
            {hero.cta}
            <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink
            href={`/${locale}#portfolio`}
            variant="outline"
            size="lg"
            onClick={() =>
              trackCtaClick("hero-secondary", `/${locale}#portfolio`)
            }
          >
            {hero.ctaSecondary}
          </ButtonLink>
        </motion.div>

        {/* Stats row with dividers */}
        <motion.div
          className="mt-16 inline-flex items-center divide-x divide-border"
          {...fadeUpProps(0.45)}
        >
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center px-8 sm:px-12 first:pl-0 last:pr-0"
            >
              <p className="text-3xl font-black text-primary tracking-tight leading-none">
                {item.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1.5 font-medium uppercase tracking-widest">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
