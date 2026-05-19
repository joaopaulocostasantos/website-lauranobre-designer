"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/i18n";

interface StepsSectionProps {
  dict: Dictionary;
}

export function StepsSection({ dict }: StepsSectionProps) {
  const { steps } = dict;

  return (
    <section className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {steps.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            {steps.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.items.map((step, idx) => (
            <motion.div
              key={step.step}
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Connector line */}
              {idx < steps.items.length - 1 && (
                <div
                  aria-hidden
                  className="hidden lg:block absolute top-5 left-[calc(50%+24px)] right-0 h-px bg-border"
                />
              )}
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0 z-10">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-bold text-base text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
