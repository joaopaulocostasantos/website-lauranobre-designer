import type { Locale } from "@/lib/locale";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lauranobre.design";

export default function JsonLd({ locale }: { locale: Locale }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Laura Nobre Design",
    description:
      "Design de posts para redes sociais, identidade visual e apresentações.",
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    sameAs: [
      "https://www.instagram.com/lauranobredsgn/",
      "https://www.tiktok.com/@lauranobredsgn",
      "https://www.behance.net/laura-nobre",
      "https://www.linkedin.com/in/laura-nobre-/",
    ],
    priceRange: "$$",
    serviceType: [
      "Social Media Design",
      "Brand Identity",
      "Presentation Design",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
