import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/locale";
import { getDictionary } from "@/i18n";
import { ThemeProvider } from "@/providers/theme-provider";
import { ConsentProvider } from "@/providers/consent-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { Toaster } from "@/components/ui/sonner";
import { AnalyticsGate } from "@/components/layout/analytics-gate";
import JsonLd from "@/components/layout/json-ld";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: {
      default: "Laura Nobre — Designer",
      template: `%s | Laura Nobre`,
    },
    description: dict.hero.sub,
    openGraph: {
      type: "website",
      locale: locale === "pt" ? "pt_BR" : locale === "en" ? "en_US" : "es_ES",
      siteName: "Laura Nobre Design",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const dict = getDictionary(locale as Locale);

  return (
    <ThemeProvider>
      <ConsentProvider>
        <AnalyticsGate />
        <JsonLd locale={locale as Locale} />
        <Header dict={dict} locale={locale as Locale} />
        <main className="flex-1">{children}</main>
        <Footer dict={dict} locale={locale as Locale} />
        <CookieBanner dict={dict} locale={locale as Locale} />
        <Toaster position="bottom-right" />
      </ConsentProvider>
    </ThemeProvider>
  );
}
