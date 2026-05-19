import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { locales, type Locale } from "@/lib/locale";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { StepsSection } from "@/components/sections/steps-section";
import { CtaSection } from "@/components/sections/cta-section";
import { AboutSection } from "@/components/sections/about-section";
import { FaqSection } from "@/components/sections/faq-section";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: "Laura Nobre — Designer",
    description: dict.hero.sub,
    openGraph: {
      title: "Laura Nobre — Designer",
      description: dict.hero.sub,
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <>
      <HeroSection dict={dict} locale={locale as Locale} />
      <ServicesSection dict={dict} />
      <PortfolioSection dict={dict} locale={locale as Locale} />
      <StepsSection dict={dict} />
      <CtaSection dict={dict} locale={locale as Locale} />
      <AboutSection dict={dict} />
      <FaqSection dict={dict} />
    </>
  );
}
