"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/i18n";

interface StepsSectionProps {
  dict: Dictionary;
}

export function StepsSection({ dict }: StepsSectionProps) {
  const { steps } = dict;

  return (
    <section className="py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div
            className="w-10 h-0.5 bg-primary mx-auto mb-5 rounded-full"
            aria-hidden
          />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {steps.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            {steps.sub}
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {steps.items.map((step, idx) => (
            <motion.div
              key={step.step}
              className="flex gap-6 sm:gap-8"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Circle + vertical connector */}
              <div className="flex flex-col items-center">
                <div className="relative shrink-0">
                  <div
                    className="absolute inset-0 rounded-full bg-primary/15 scale-[1.6]"
                    aria-hidden
                  />
                  <div className="relative w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-black text-base z-10">
                    {step.step}
                  </div>
                </div>

                {/* Connector line */}
                {idx < steps.items.length - 1 && (
                  <div
                    className="w-px flex-1 min-h-10 mt-3"
                    style={{
                      background:
                        "linear-gradient(to bottom, oklch(0.43 0.063 232 / 0.35), oklch(0.43 0.063 232 / 0.08))",
                    }}
                    aria-hidden
                  />
                )}
              </div>

              {/* Content */}
              <div className={idx < steps.items.length - 1 ? "pb-12" : "pb-0"}>
                <div className="pt-2.5">
                  <h3 className="font-bold text-lg text-foreground mb-2">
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
