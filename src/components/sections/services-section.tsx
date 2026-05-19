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
    <section id="servicos" className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div
            className="w-10 h-0.5 bg-primary mx-auto mb-5 rounded-full"
            aria-hidden
          />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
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
                <Card className="h-full border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden group bg-card">
                  {/* Top accent line */}
                  <div className="h-0.5 bg-gradient-to-r from-primary via-primary/80 to-primary/30" />
                  <CardHeader className="pb-4 pt-7">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center mb-5 group-hover:from-primary/25 group-hover:to-primary/10 transition-colors duration-300">
                      <Icon size={26} className="text-primary" aria-hidden />
                    </div>
                    <h3 className="text-lg font-bold text-foreground leading-snug">
                      {service.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-5">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <Badge
                      variant="outline"
                      className="self-start text-xs border-primary/25 text-primary bg-primary/5"
                    >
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
