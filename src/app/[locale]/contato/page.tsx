import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { locales, type Locale } from "@/lib/locale";
import { ContactForm } from "@/components/sections/contact-form";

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
    title: dict.contact.title,
    description: dict.contact.sub,
  };
}

export default async function ContatoPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const { contact } = dict;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {contact.title}
          </h1>
          <p className="text-muted-foreground text-lg">{contact.sub}</p>
        </div>
        <ContactForm dict={dict} locale={locale as Locale} />
      </div>
    </div>
  );
}
