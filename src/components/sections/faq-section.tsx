"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Dictionary } from "@/i18n";

interface FaqSectionProps {
  dict: Dictionary;
}

export function FaqSection({ dict }: FaqSectionProps) {
  const { faq } = dict;

  return (
    <section id="faq" className="py-28 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div
            className="w-10 h-0.5 bg-primary mx-auto mb-5 rounded-full"
            aria-hidden
          />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {faq.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">{faq.sub}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Accordion className="space-y-3">
            {faq.items.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={idx}
                className="border-0 rounded-xl bg-muted/40 shadow-sm hover:bg-muted/60 transition-colors overflow-hidden"
              >
                <AccordionTrigger className="text-left font-semibold text-sm sm:text-base px-6 py-5 hover:no-underline text-foreground">
                  <span className="flex items-start gap-3">
                    <span className="text-primary font-black text-xs mt-0.5 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed px-6 pb-5 pl-12">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
