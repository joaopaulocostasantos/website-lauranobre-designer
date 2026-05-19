"use client";

import { motion } from "framer-motion";
import { ImageIcon, Palette, Presentation } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Dictionary } from "@/i18n";

const ICONS = { ImageIcon, Palette, Presentation };

interface ServicesSectionProps {
  dict: Dictionary;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const card = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function ServicesSection({ dict }: ServicesSectionProps) {
  const { services } = dict;

  return (
    <section id="servicos" className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {services.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            {services.sub}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.items.map((service) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS] ?? Palette;
            return (
              <motion.div key={service.title} variants={card}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-border/50 group">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon size={24} className="text-primary" aria-hidden />
                    </div>
                    <h3 className="text-lg font-bold text-foreground leading-snug">
                      {service.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <Badge variant="secondary" className="self-start text-xs">
                      {service.ideal}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
