"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Dictionary } from "@/i18n";

interface AboutSectionProps {
  dict: Dictionary;
}

export function AboutSection({ dict }: AboutSectionProps) {
  const { about, highlights } = dict;

  return (
    <section id="sobre" className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo with decorative offset */}
          <motion.div
            className="relative max-w-sm mx-auto lg:mx-0"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Decorative background square */}
            <div
              className="absolute -bottom-5 -right-5 w-full h-full rounded-2xl bg-primary/10"
              aria-hidden
            />

            {/* Image container */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-muted">
              <Image
                src="/about/laura-nobre.jpg"
                alt={about.imageAlt}
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
                priority={false}
              />
              {/* Fallback text shown only when image fails */}
              <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-sm select-none">
                {about.imageAlt}
              </div>
            </div>
          </motion.div>

          {/* Text + stats */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="w-10 h-0.5 bg-primary mb-5 rounded-full" aria-hidden />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6">
              {about.title}
            </h2>
            <div className="flex flex-col gap-4">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-muted-foreground leading-relaxed text-base"
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Stats row */}
            <div className="mt-10 pt-8 border-t border-border flex items-center divide-x divide-border">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col px-6 sm:px-8 first:pl-0 last:pr-0"
                >
                  <p className="text-2xl sm:text-3xl font-black text-primary tracking-tight leading-none">
                    {item.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5 font-medium uppercase tracking-widest">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
