"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";
import { projects } from "@/data/portfolio";
import { trackCtaClick } from "@/lib/ga4";

interface PortfolioSectionProps {
  dict: Dictionary;
  locale: Locale;
}

const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  "social-media": { pt: "Social Media", en: "Social Media", es: "Redes Sociales" },
  "identidade-visual": {
    pt: "Identidade Visual",
    en: "Brand Identity",
    es: "Identidad Visual",
  },
  apresentacao: {
    pt: "Apresentação",
    en: "Presentation",
    es: "Presentación",
  },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export function PortfolioSection({ dict, locale }: PortfolioSectionProps) {
  const { portfolio } = dict;

  return (
    <section id="portfolio" className="py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div
            className="w-10 h-0.5 bg-primary mx-auto mb-5 rounded-full"
            aria-hidden
          />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {portfolio.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            {portfolio.sub}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => (
            <motion.div key={project.slug} variants={item}>
              <Link
                href={`/${locale}/portfolio/${project.slug}`}
                className="group block rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-card"
                aria-label={`Ver projeto: ${project.title}`}
              >
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm">
                      {portfolio.viewAll}
                      <ArrowRight size={14} />
                    </span>
                  </div>

                  {/* Category badge — top left */}
                  <div className="absolute top-3 left-3">
                    <Badge
                      variant="secondary"
                      className="text-xs shadow-sm bg-background/90 backdrop-blur-sm text-foreground border-0"
                    >
                      {CATEGORY_LABELS[project.category]?.[locale] ??
                        project.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-5 bg-card">
                  <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {portfolio.viewAll}
                    <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-lg font-semibold text-foreground mb-5">
            {portfolio.cta}
          </p>
          <ButtonLink
            href={`/${locale}/contato`}
            size="lg"
            className="shadow-lg shadow-primary/20"
            onClick={() =>
              trackCtaClick("portfolio-cta", `/${locale}/contato`)
            }
          >
            {portfolio.ctaButton}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
